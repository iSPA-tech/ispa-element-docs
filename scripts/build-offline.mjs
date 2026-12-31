/* global process, Buffer */
// Builds the offline copy of the documentation: static pages in every language that open from file://, the English
// pages as Markdown, and a list of the files with their checksums.
// Usage: node scripts/build-offline.mjs --out <folder> [--date YYYY-MM-DD] [--zip <file>]
// The date is the one that the copy names; without it, that of the last commit. The same input gives the same bytes.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import * as fs from 'node:fs'
import { createRequire, registerHooks } from 'node:module'
import * as os from 'node:os'
import * as path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

import { pageFile, relative, resolveHref, siteUrl } from './offline/links.mjs'
import { renderPage, stripTags } from './offline/render.mjs'
import { fill, strings } from './offline/strings.mjs'
import { zip } from './offline/zip.mjs'

const started = performance.now()
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { values: options } = parseArgs({ options: { out: { type: 'string' }, date: { type: 'string' }, zip: { type: 'string' } } })
if (!options.out) {
  console.error('Usage: node scripts/build-offline.mjs --out <folder> [--date YYYY-MM-DD] [--zip <file>]')
  process.exit(1)
}
const out = path.resolve(options.out)
const zipFile = options.zip && path.resolve(options.zip)
// Only a folder that an earlier run wrote is replaced.
if (fs.existsSync(out) && fs.readdirSync(out).length) {
  const marker = path.join(out, 'version.json')
  if (!fs.existsSync(marker) || JSON.parse(fs.readFileSync(marker, 'utf8')).kind !== 'ispa-element-offline-docs') {
    console.error(`${out} has files that this script did not write. Choose an empty folder.`)
    process.exit(1)
  }
}

// The modules of the site read their files from the working folder. The committed snapshot, not a library checkout
// that happens to stand beside this one, is what the pages are made from.
process.chdir(root)
process.env.ELEMENT_CONTRACTS_SOURCE = process.env.ELEMENT_CONTRACTS_SOURCE ?? 'snapshot'
// navigation.ts and site-locale.ts are plain data with types, which Node.js strips; only their `@/` needs help.
registerHooks({
  resolve: (specifier, context, next) => (specifier.startsWith('@/') ? next(pathToFileURL(path.join(root, 'src', `${specifier.slice(2)}.ts`)).href, context) : next(specifier, context)),
  load: (url, context, next) => next(url, url.startsWith('file:') && url.endsWith('.ts') ? { ...context, format: 'module-typescript' } : context),
})
// Loaded only now, after the working folder is set. Node.js can `require` a module, so no top-level await is needed.
const require = createRequire(import.meta.url)
const site = (file) => require(path.join(root, 'src/lib', file))
const { getComponentNav, getPage: readPage, isRealPage, listSlugs, locales } = site('content/pages.mjs')
// A page is asked for several times, and each time its sources would be read again.
const once = (read) => {
  const cache = new Map()
  return (...args) => {
    const key = args.flat().join('/')
    if (!cache.has(key)) cache.set(key, read(...args))
    return cache.get(key)
  }
}
const getPage = once(readPage)
const { platforms, examplePlatforms } = site('content/platforms.mjs')
const { loadPatterns } = site('content/patterns.mjs')
const { componentReference } = site('content/reference.mjs')
const { loadRegistry } = site('content/registry.mjs')
const { getApplication } = site('content/showcase.mjs')
const { getNavigation, flattenNavigationLinks } = site('navigation.ts')
const { getLocaleMessages, translationNotes } = site('site-locale.ts')

const read = (...file) => fs.readFileSync(path.join(root, ...file), 'utf8')
const git = (...args) => {
  try {
    return execFileSync('git', ['--no-optional-locks', ...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}
const { version } = JSON.parse(read('src/generated/contracts-version.json'))
const commit = git('rev-parse', 'HEAD') || process.env.VERCEL_GIT_COMMIT_SHA || null
const uncommitted = git('status', '--porcelain', '--', 'src', 'public', 'scripts') !== ''
const date = options.date ?? git('log', '-1', '--format=%cs')
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
  console.error('Give the date as --date YYYY-MM-DD')
  process.exit(1)
}

const registry = loadRegistry()
const patterns = loadPatterns()
const data = {
  examples: JSON.parse(read('src/generated/examples.json')),
  platformsOf: JSON.parse(read('src/generated/platforms.json')),
  platforms: Object.fromEntries(examplePlatforms.map((key) => [key, platforms[key]])),
  patterns,
  patternSources: Object.fromEntries(
    patterns.patterns.flatMap(({ id }) => {
      const file = `public/showcase/patterns/sources/${id}.json`
      return fs.existsSync(path.join(root, file)) ? [[id, JSON.parse(read(file))]] : []
    }),
  ),
  application: getApplication,
  reference: once(componentReference),
  uses: (id) =>
    Object.keys(registry.adapters).flatMap((key) => {
      const entry = registry.entry(key, id)
      return entry && typeof entry.use === 'string' ? [{ label: platforms[key]?.label ?? key, import: entry.import, use: entry.use }] : []
    }),
}

const slugs = listSlugs()
const known = new Set(slugs.map((slug) => slug.join('/')))
const absent = new Set()
const unknown = new Map()
const reporter = (file) => (tag) => unknown.set(tag, (unknown.get(tag) ?? new Set()).add(file))
const files = new Map()
const add = (name, content) => files.set(name, Buffer.from(content))
const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])

// The frame of a page.
const head = (title, base, lang, description) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>${description ? `\n<meta name="description" content="${escape(description)}">` : ''}
<link rel="icon" href="data:,">
<link rel="stylesheet" href="${base}assets/style.css">
</head>
`
const languageNames = { en: 'English', vi: 'Tiếng Việt', es: 'Español' }
const keyOf = (href) => href.split('/').slice(2).join('/')

function navigation(locale) {
  // An entry without a page has nothing to open here.
  const written = (links) =>
    links.flatMap((link) => {
      if (known.has(keyOf(link.href))) return [{ ...link, links: written(link.links ?? []) }]
      absent.add(keyOf(link.href))
      return written(link.links ?? [])
    })
  const sections = getNavigation(getComponentNav(), locale).map((section) => ({ ...section, links: written(section.links) })).filter(({ links }) => links.length)
  const listed = new Set(flattenNavigationLinks(sections).map((link) => keyOf(link.href)))
  const others = [...known].filter((key) => !listed.has(key))
  if (others.length) sections.push({ title: strings[locale].other, links: others.map((key) => ({ title: getPage(locale, key.split('/')).frontmatter.title, href: `/${locale}/${key}` })) })
  return sections
}

function navigationHtml(sections, from, locale) {
  const item = (link, sub = '') => {
    const to = pageFile(locale, keyOf(link.href))
    return `<li${sub}><a href="${relative(from, to)}"${to === from ? ' aria-current="page"' : ''}>${escape(link.title)}</a></li>` + (link.links ?? []).map((child) => item(child, ' class="sub"')).join('')
  }
  return sections.map(({ title, links }) => `<p>${escape(title)}</p>\n<ul>${links.map((link) => item(link)).join('\n')}</ul>`).join('\n')
}

/** A page without a translation is the English text under a notice. */
const bodyOf = (locale, slug) => getPage(locale, slug).markdown.replace(/^---\s*\n[\s\S]*?\n---\s*/, '')
const isFallback = (locale, slug) => locale !== 'en' && bodyOf(locale, slug).endsWith(bodyOf('en', slug))

const searchData = {}
const pagesPerLanguage = {}
for (const locale of locales) {
  const t = strings[locale]
  const messages = getLocaleMessages(locale)
  const sections = navigation(locale)
  const order = flattenNavigationLinks(sections).filter((link, index, all) => all.findIndex((other) => other.href === link.href) === index)
  searchData[locale] = []
  pagesPerLanguage[locale] = { pages: slugs.length, translated: slugs.filter((slug) => locale === 'en' || !isFallback(locale, slug)).length }

  for (const slug of slugs) {
    const key = slug.join('/')
    const from = pageFile(locale, key)
    const base = relative(from, 'x').slice(0, -1)
    const page = getPage(locale, slug)
    const real = isRealPage(locale, slug)
    const textLocale = real ? locale : 'en'
    const { title, description, wide } = page.frontmatter
    const { html, sections: parts } = renderPage(page.markdown, { from, locale, textLocale, known, report: reporter(from), data })

    if (real) searchData[locale].push([from, title, parts.filter((part) => part.title || part.text).map((part) => [part.id, part.title, part.text])])

    const english = real ? '' : ' lang="en"'
    const contents = parts.filter((part) => part.id)
    const index = order.findIndex((link) => keyOf(link.href) === key)
    const turn = (link, label, arrow) => (link ? `<a href="${relative(from, pageFile(locale, keyOf(link.href)))}"><small>${label}</small><br>${arrow(escape(link.title))}</a>` : '<span></span>')
    const note = real && translationNotes[locale]
    add(
      from,
      `${head(`${title} · iSPA Element ${version}`, base, locale, description)}<body data-root="${base}" data-language="${locale}" data-copy="${t.copy}" data-copied="${t.copied}" data-results="${t.results}" data-loading="${t.loading}" data-none="${messages.noResultsLabel}">
<header class="top">
<a href="${relative(from, pageFile(locale, ''))}">iSPA Element ${version}</a>
<a class="to-pages" href="#pages">${t.menu}</a>
<form class="search" role="search" hidden>
<input type="search" aria-label="${messages.searchPlaceholder}" placeholder="${messages.searchPlaceholder}" autocomplete="off" spellcheck="false">
<div class="results"><p role="status"></p><ul></ul></div>
</form>
<nav class="languages" aria-label="${messages.languageLabel}">${locales.map((other) => `<a href="${relative(from, pageFile(other, key))}" lang="${other}" hreflang="${other}"${other === locale ? ' aria-current="true"' : ''}>${languageNames[other]}</a>`).join('\n')}</nav>
</header>
<div class="frame">
<main>
<article${english}>
<h1>${escape(title)}</h1>
${html}
</article>
<nav class="turn" aria-label="${messages.previousPageLabel}, ${messages.nextPageLabel}">${turn(order[index - 1], messages.previousPageLabel, (name) => `← ${name}`)}${turn(order[index + 1], messages.nextPageLabel, (name) => `${name} →`)}</nav>
<footer>
${note ? `<p>${escape(note.text)} <a class="web" href="${note.href}">${escape(note.linkLabel)}</a>.</p>\n` : ''}<p>${fill(t.offline, { version, date })} <a class="web" href="${siteUrl}/${locale}${key && `/${key}`}">${t.online}</a></p>
</footer>
</main>
${contents.length && !wide ? `<nav class="contents" aria-label="${messages.tableOfContentsLabel}"><p>${messages.tableOfContentsLabel}</p><ul${english}>${contents.map((part) => `<li${part.level === 3 ? ' class="sub"' : ''}><a href="#${escape(part.id)}">${escape(part.title)}</a></li>`).join('\n')}</ul></nav>\n` : ''}<nav class="pages" id="pages" aria-label="${t.menu}">
${navigationHtml(sections, from, locale)}
</nav>
</div>
<script src="${base}assets/search.js"></script>
<script src="${base}assets/app.js"></script>
</body>
</html>
`,
    )
  }
}

// An English page in another language links to the English headings, which the translated page does not have: such a
// link goes to the English page. An anchor that no page has is taken off, so that the link still opens its page.
const anchors = new Map([...files].map(([name, content]) => [name, new Set([...content.toString().matchAll(/ id="([^"]+)"/g)].map((match) => match[1]))]))
const lost = new Set()
for (const [name, content] of files) {
  add(
    name,
    content.toString().replace(/(<a href=")([^"#:]*)#([^"]+)"/g, (link, start, file, anchor) => {
      const target = file ? path.posix.join(path.posix.dirname(name), file) : name
      const id = decodeURIComponent(anchor)
      if (anchors.get(target)?.has(id)) return link
      const english = target.replace(/^\w+/, 'en')
      if (anchors.get(english)?.has(id)) return `${start}${relative(name, english)}#${anchor}"`
      lost.add(`${name}: ${file}#${anchor}`)
      return `${start}${file || path.posix.basename(name)}"`
    }),
  )
}

for (const name of ['style.css', 'app.js', 'search.js']) add(`assets/${name}`, read('scripts/offline', name))
// U+2028 and U+2029 are fine in JSON and in a script since ES2019.
for (const [locale, pages] of Object.entries(searchData)) add(`assets/search-${locale}.js`, `window.ispaSearchData=${JSON.stringify(pages)}\n`)

// The English pages as Markdown: what scripts/build-ai.mjs writes for the site, run in a folder of its own.
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'ispa-offline-'))
try {
  fs.symlinkSync(path.join(root, 'src'), path.join(work, 'src'))
  execFileSync(process.execPath, [path.join(root, 'scripts/build-ai.mjs')], { cwd: work, stdio: ['ignore', 'ignore', 'inherit'] })
  for (const slug of slugs) {
    const key = slug.join('/')
    const from = markdownFile('en', key)
    let text = fs.readFileSync(path.join(work, 'public', `en/${key || 'index'}.md`), 'utf8')
    if (slug[0] === 'components' && slug.length === 2) text = withExamples(text, slug[1])
    if (key === 'patterns') text += `\n## Source code\n\n${patterns.patterns.filter(({ id }) => data.patternSources[id]).map(({ id, title }) => `- [${title}](${siteUrl}/pattern-sources/${id})`).join('\n')}\n`
    add(from, localMarkdown(text, from))
  }
} finally {
  fs.rmSync(work, { recursive: true, force: true })
}
for (const { id, title } of patterns.patterns) {
  const sources = data.patternSources[id]
  if (!sources) continue
  const blocks = Object.entries(sources).flatMap(([key, list]) => [`## ${platforms[key]?.label ?? key}`, ...list.map(({ name, code }) => `### ${name}\n\n${fence(code, name.split('.').pop())}`)])
  add(`markdown/pattern-sources/${id}.md`, `# ${title}: source code\n\nThe description is in [Patterns](../en/patterns.md).\n\n${blocks.join('\n\n')}\n`)
}

function markdownFile(_, key) {
  return `markdown/en/${key || 'index'}.md`
}
function fence(code, language) {
  // Longer than any run of backticks in the code.
  const ticks = '`'.repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map(([run]) => run.length + 1)))
  return `${ticks}${language}\n${code.trimEnd()}\n${ticks}`
}
/** The site names the JSON files with the sources. Here the sources themselves are in the page. */
function withExamples(text, id) {
  const sources = data.examples[id]
  if (!sources) return text
  const names = [...new Set(Object.values(sources).flatMap(Object.keys))].filter((name) => name !== 'vi').sort((a, b) => (b === 'basic') - (a === 'basic') || a.localeCompare(b))
  const languages = { blade: 'blade', react: 'tsx', 'react-native': 'tsx', flutter: 'dart' }
  const section = `## Examples\n\n${names.flatMap((name) => [`### Example: ${name}`, ...examplePlatforms.filter((key) => sources[key]?.[name]).flatMap((key) => [`#### ${platforms[key].label}`, fence(sources[key][name], languages[key] ?? key)])]).join('\n\n')}\n`
  const listed = /^## Examples\n\nThe sources \([^\n]*\n\n(?:- \[[^\n]*\n?)+/m
  return listed.test(text) ? text.replace(listed, () => section) : `${text}\n${section}`
}
/** Links to other Markdown files, and no tag that build-ai.mjs left. Code stays as it is. */
function localMarkdown(text, from) {
  let open = ''
  return text
    .split('\n')
    .map((line) => {
      const ticks = line.match(/^\s*(`{3,})/)?.[1]
      if (ticks && !open) open = ticks
      else if (ticks && ticks.length >= open.length && !line.trim().slice(ticks.length)) open = ''
      if (ticks || open) return line
      const linked = line.replace(/\]\(([^)\s]+)\)/g, (_, href) => {
        const source = href.match(new RegExp(`^${siteUrl}/pattern-sources/([\\w-]+)$`))
        if (source) return `](${relative(from, `markdown/pattern-sources/${source[1]}.md`)})`
        return `](${resolveHref(href, { from, locale: 'en', known, file: markdownFile })})`
      })
      // A heading that names its own anchor: `### Login {% #login %}`.
      if (/^#+ .*\{% #[\w-]+ %\}$/.test(linked)) return linked.replace(/\s*\{% #[\w-]+ %\}$/, '')
      return linked.includes('{%') ? stripTags(linked, reporter(from)) : linked
    })
    .join('\n')
}

// The first page.
add(
  'index.html',
  `${head(`iSPA Element ${version}: documentation`, '', 'en')}<body>
<main>
<h1>iSPA Element ${version}: documentation</h1>
<p>This is the offline copy of the documentation of iSPA Element, an open source component library. It was made on ${date}. Choose a language:</p>
<ul>
${locales.map((locale) => `<li><a href="${pageFile(locale, '')}" lang="${locale}" hreflang="${locale}">${languageNames[locale]}</a></li>`).join('\n')}
</ul>
<p>The pages, the search and the code examples work without a connection. The live examples, the playground, the applications, the pictures and the films are only on the web, and packages come from npm, Packagist or pub.dev. A link with the sign ↗ leads to the web.</p>
<p>For editors and agents, the English pages are also <a href="markdown/en/index.md">Markdown files</a>.</p>
<p><a href="README.txt">README.txt</a> · <a href="LICENSE.txt">LICENSE.txt</a> · <a href="NOTICES.txt">NOTICES.txt</a> · <a href="version.json">version.json</a></p>
<p>Current version: <a class="web" href="${siteUrl}">element.ispa.tech</a></p>
</main>
</body>
</html>
`,
)

add(
  'README.txt',
  `iSPA Element ${version}: offline copy of the documentation
Made on ${date} from commit ${commit ?? '(unknown)'}${uncommitted ? ' with changes that were not committed yet' : ''}.

What this is
  The documentation of iSPA Element, an open source component library for Vue, Laravel Blade, React, Astro, Svelte,
  plain HTML, Shopify, Mendix, React Native and Flutter, in English, Vietnamese and Spanish.

How to open it
  Unpack the ZIP and open index.html in a browser. It needs no server and no connection.
  The English pages are also Markdown files, in markdown/en. The sources of the patterns are in markdown/pattern-sources.

What does not work offline
  - Live examples, the playground, the applications of the showcase, pictures and films. They are only on the web.
  - Links with the sign \u2197, such as those to GitHub.
  - Downloads from npm, Composer (Packagist), pub.dev or GitHub: install the packages while you have a connection.

License
  The text is under CC BY 4.0, the code examples under the MIT License. See LICENSE.txt and NOTICES.txt.

Checksums
  version.json has a SHA-256 for every other file.

Current version
  ${siteUrl}
`,
)
add(
  'LICENSE.txt',
  `The text of this documentation, written by iSPA, is licensed under Creative Commons Attribution 4.0 International
(CC BY 4.0). The full text is at the end of this file.
To give credit, write: "iSPA Element documentation, by iSPA, ${siteUrl}, CC BY 4.0", and say what you changed.

The code examples, the sources of the patterns and the component contracts are licensed under the MIT License, below.

Material of others keeps the license of its owner: see NOTICES.txt and the page Credits.


${read('node_modules/@ispa-tech/element-css/LICENSE').trim()}


${read('LICENSES/CC-BY-4.0.txt').trim()}
`,
)
add('NOTICES.txt', read('scripts/offline/NOTICES.txt'))

// Nothing private and nothing of a build goes into a file for the public.
for (const [name, content] of files) {
  const text = content.toString()
  const found = [root, os.homedir(), '/Users/', 'sourceMappingURL=', '[object Object]'].find((part) => text.includes(part))
  if (found) throw new Error(`${name} contains "${found}"`)
}

const sorted = () => [...files].sort(([a], [b]) => (a < b ? -1 : 1))
const checksum = (content) => createHash('sha256').update(content).digest('hex')
add(
  'version.json',
  JSON.stringify(
    {
      kind: 'ispa-element-offline-docs',
      version,
      commit,
      // True when the working folder had changes that this commit does not have.
      uncommitted,
      date,
      source: siteUrl,
      languages: pagesPerLanguage,
      pages: slugs.length * locales.length,
      files: Object.fromEntries(sorted().map(([name, content]) => [name, checksum(content)])),
    },
    null,
    1,
  ) + '\n',
)

fs.rmSync(out, { recursive: true, force: true })
for (const [name, content] of files) {
  fs.mkdirSync(path.dirname(path.join(out, name)), { recursive: true })
  fs.writeFileSync(path.join(out, name), content)
}

const kinds = { 'pages en': /^en\//, 'pages vi': /^vi\//, 'pages es': /^es\//, 'search en': /search-en/, 'search vi': /search-vi/, 'search es': /search-es/, markdown: /^markdown\//, other: /./ }
const table = {}
for (const [name, content] of sorted()) {
  const kind = Object.keys(kinds).find((key) => kinds[key].test(name))
  table[kind] = table[kind] ?? { files: 0, bytes: 0, 'in the ZIP': 0 }
  table[kind].files++
  table[kind].bytes += content.length
  if (zipFile) table[kind]['in the ZIP'] += zip([[name, content]], date).length
}
console.table(table)
if (zipFile) {
  const archive = zip(sorted().map(([name, content]) => [`ispa-element-docs-${version}/${name}`, content]), date)
  fs.mkdirSync(path.dirname(zipFile), { recursive: true })
  fs.writeFileSync(zipFile, archive)
  console.log(`${zipFile}: ${archive.length} bytes, SHA-256 ${checksum(archive)}`)
}
if (unknown.size) console.warn(`Unknown tags, their text was kept: ${[...unknown].map(([tag, where]) => `${tag} (${where.size} files, ${[...where][0]})`).join(', ')}`)
if (absent.size) console.warn(`Left out of the list of pages, because there is no such page: ${[...absent].join(', ')}`)
if (lost.size) console.warn(`Links to a heading that does not exist, now to the page: ${[...lost].join(', ')}`)
if (uncommitted) console.warn('The working folder has changes that are not committed: version.json says so.')
console.log(`${files.size} files, ${sorted().reduce((sum, [, content]) => sum + content.length, 0)} bytes, ${((performance.now() - started) / 1000).toFixed(1)} s`)
