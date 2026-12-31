/* global Buffer, process */
// Writes what AI coding agents read, in English, into public/ (git-ignored, made again by every build):
//   llms.txt, llms-guides.txt, llms-full.txt   the index of https://llmstxt.org and the whole text
//   en/**/*.md                                 a plain Markdown twin of every English page
//   api/components.json                             the component index
//   api/components/<id>.json                   one component: platforms and contract
//   api/components/<id>/<platform>.json        one component on one platform: registry entry and examples
// Everything comes from what the pages are built from (guides, contracts, registry, example snapshot), so nothing
// here is written by hand, except the few sentences of llms.txt.
// Usage: node scripts/build-ai.mjs [--check]   (--check writes nothing and fails when public/ is stale)
import * as fs from 'fs'
import * as path from 'path'

import { contractsDir, loadContracts } from '../src/lib/content/contracts.mjs'
import { groupOf, groupOrder } from '../src/lib/content/groups.mjs'
import { getPage, listSlugs } from '../src/lib/content/pages.mjs'
import { platforms } from '../src/lib/content/platforms.mjs'
import { componentReference } from '../src/lib/content/reference.mjs'
import { loadRegistry, registryReference } from '../src/lib/content/registry.mjs'
import { getApplication } from '../src/lib/content/showcase.mjs'
import { siteUrl } from '../src/lib/content/site.mjs'

const root = process.cwd()
const out = path.join(root, 'public')
const owned = ['llms.txt', 'llms-guides.txt', 'llms-full.txt', 'api', 'en']
const repository = 'https://github.com/iSPA-tech/ispa-element'

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const optionalJson = (...files) => {
  const file = files.find((candidate) => fs.existsSync(candidate))
  return file ? readJson(file) : null
}

// The contracts package (sibling, npm or snapshot) has the registry and the adapter status beside `components`.
const packageDir = path.dirname(contractsDir())
const registry = loadRegistry()
const adapterStatus = readJson(path.join(packageDir, 'adapter-status.json')).components
const { version } = optionalJson(path.join(packageDir, 'contracts-version.json'), path.join(packageDir, 'package.json'))
const examples = readJson(path.join(root, 'src/generated/examples.json'))
const platformsOf = readJson(path.join(root, 'src/generated/platforms.json'))
const contracts = loadContracts()

const slugs = listSlugs()
const known = new Set(slugs.map((slug) => slug.join('/')))
const markdownPath = (slug) => `/en/${slug.length ? slug.join('/') : 'index'}.md`
const markdownUrl = (slug) => siteUrl + markdownPath(slug)

/** A root-relative link of the content: to the Markdown twin when it is a page, else to the file on the site. */
function absolute(href) {
  const [, pathname, suffix = ''] = href.match(/^([^?#]*)([?#].*)?$/)
  const target = pathname.replace(/^\/|\/$/g, '')
  return (known.has(target) ? markdownUrl(target ? target.split('/') : []) : siteUrl + pathname) + suffix
}

const attributes = (text) => Object.fromEntries([...text.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]))

/** The Markdoc tags of the site as plain Markdown. Other `{% %}` text (Liquid in the Shopify guide) stays. */
function plain(markdoc) {
  const names = new Set()
  const body = markdoc
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '')
    .replace(/\{% component-count ([^%]*?)\/%\}/g, (_, a) => {
      const { platform } = attributes(a)
      return String(Object.values(platformsOf).filter((list) => list.includes(platform)).length)
    })
    .replace(/\{% quick-link ([\s\S]*?)\/%\}/g, (_, a) => {
      const { title, href, description } = attributes(a)
      return `- [${title}](${href}): ${description}`
    })
    .replace(/\{% callout([^%]*?)%\}\s*([\s\S]*?)\s*\{% \/callout %\}/g, (_, a, text) => {
      const { title } = attributes(a)
      return [title ? `**${title}.**` : null, text].filter(Boolean).join(' ').replace(/^/gm, '> ')
    })
    .replace(/\{% status ([^%]*?)\/%\}/g, (_, a) => {
      const { value, group } = attributes(a)
      return `Status: ${value}. Group: ${group}.`
    })
    .replace(/\{% application ([^%]*?)\/%\}/g, (_, a) => {
      const { id, name, madeWith, element, online, source, starter } = getApplication(attributes(a).id)
      return [
        `- Made with: ${madeWith}, iSPA Element ${element}`,
        `- Online: ${online ? siteUrl + online : 'no, it needs a server'}`,
        `- Source: [${name}](${source})`,
        `- Starter: [${starter.label}](${starter.href})`,
        `- About it: [${name}](/showcase/${id})`,
      ].join('\n')
    })
    // The import lines; the names by platform are in the JSON files, which the examples section links to.
    .replace(/\{% component-use ([^%]*?)\/%\}/g, (_, a) =>
      Object.entries(componentReference(attributes(a).id))
        .map(([platform, entry]) => `- ${platforms[platform].label}: \`${entry.import ?? entry.use}\``)
        .join('\n')
    )
    .replace(/\{% component-notes [^%]*?\/%\}/g, 'These are the names of Vue and Blade. The reference of each other platform has its own names, types and descriptions.')
    // A picture says nothing here; the steps of a film are in the text of its page.
    .replace(/\{% (screenshot|walkthrough) ([^%]*?)\/%\}/g, '')
    .replace(/^(#+ .*?) \{% #[\w-]+ %\}$/gm, '$1')
    .replace(/\{% example ([^%]*?)\/%\}/g, (_, a) => {
      names.add(attributes(a).name)
      return ''
    })
    .replace(/\{% \/?(quick-links|platform-switch|playground|component-api|component-filter|component-list|pattern-filter|pattern|code-tabs|code-tab-item)\b[^%]*%\}/g, '')
    .replace(/\]\((\/[^)\s]*)\)/g, (_, href) => `](${absolute(href)})`)
    .replace(/\n{3,}/g, '\n\n')
    // The cards of the start page become one list.
    .replace(/^(- \[.*)\n\n(?=- \[)/gm, '$1\n')
    .trim()
  return { body, names: [...names] }
}

const platformsFor = (id) => platformsOf[id] ?? ['vue']
const platformReference = (id, platform) => `${siteUrl}/api/components/${id}/${platform}.json`

function page(slug) {
  const source = getPage('en', slug)
  const { title, description } = source.frontmatter
  let { body, names } = plain(source.markdown)
  if (slug[0] === 'components' && slug.length === 2 && names.length) {
    const id = slug[1]
    const links = platformsFor(id).map((p) => `- [${platforms[p].label}](${platformReference(id, p)})`)
    const section = `## Examples\n\nThe sources (${names.map((n) => `\`${n}\``).join(', ')}) are in one file for each platform, under \`examples\`:\n\n${links.join('\n')}`
    body = body.replace(/^## Examples$/m, () => section)
  }
  // A component page starts with its summary already.
  const lead = description && !body.startsWith(description) ? `> ${description}\n\n` : ''
  return `# ${title}\n\n${lead}${body}\n`
}

const files = new Map()
// Credits of other projects have one place, the credits page: a licence notice that the registry took from a source
// comment does not go on a component's reference.
const withoutCredits = (key, value) =>
  key === 'doc' && typeof value === 'string' ? value.replace(/Ported from [^\n]*License[^\n]*\n?/g, '').trim() || undefined : value
// The registry leaves the commit open; a reader gets the tag of the documented release.
const json = (file, data) => files.set(file, JSON.stringify(data, withoutCredits, 1).replaceAll('/blob/<commit>/', `/blob/v${version}/`) + '\n')
const pages = slugs.map((slug) => ({ slug, key: slug.join('/'), markdown: page(slug), ...getPage('en', slug).frontmatter }))
for (const p of pages) files.set(markdownPath(p.slug).slice(1), p.markdown)

/** An install command with the number of this version: without one, a later release may be installed than the one described here. */
const exact = (command) =>
  command
    .replace(/^npm install (?!--save-exact)/, 'npm install --save-exact ')
    .replace(/(@ispa-tech\/[\w-]+)(?=\s|$)/g, `$1@${version}`)
    .replaceAll('<version>', version)

// Components.
const platformInfo = Object.fromEntries(
  Object.entries(platforms).map(([key, { label, href }]) => {
    const { package: name, install } = registry.adapters[key] ?? {}
    return [key, { label, setup_guide: absolute(href), ...(name ? { package: name, install: install.map(exact) } : {}) }]
  }),
)

const notes = {
  registry: registry.carries.states
    ? 'The names in `registry` are those of this platform. `registry.states` says how far each group can be trusted. `registry.contract` uses the names of the Vue API.'
    : 'The names in `registry` are those of this platform, read from its source (see its `status` and `api.unverified`). `registry.contract` is the behavior contract, which uses the names of the Vue API.',
  missing: 'The registry says that this platform does not have the component (`registry.reason`): check before you use it.',
  contract:
    'The component registry has no entry for this component on this platform. The contract uses the names of the Vue API, which may differ here: check the examples and the types or views of the installed package before you use a name.',
}

const index = contracts.map((contract) => {
  const { id, title, data, summary, note: correction } = contract
  // The released contract and registry stay as they are; a known error in them is named beside them.
  const known_error = correction ? { documentation_correction: correction } : {}
  const on = platformsFor(id)
  const entries = Object.fromEntries(
    Object.keys(registry.adapters).flatMap((adapter) => {
      const found = registry.entry(adapter, id)
      return found ? [[adapter, found]] : []
    }),
  )
  for (const platform of on) {
    const found = entries[platform] ?? null
    const source = found ? (found.status === 'missing' ? 'missing' : 'registry') : 'contract'
    const sources = Object.fromEntries(Object.entries(examples[id]?.[platform] ?? {}).filter(([name]) => name !== 'vi'))
    json(`api/components/${id}/${platform}.json`, {
      schema: 1,
      version,
      component: id,
      title,
      platform,
      ...platformInfo[platform],
      source: found ? 'registry' : 'contract',
      note: notes[source],
      ...known_error,
      ...(platform === 'vue' && Object.keys(sources).length
        ? { examples_note: 'Samples that write `<i-name>` without an import rely on the plugin: `app.use(IspaElement)`.' }
        : {}),
      contract: `${siteUrl}/api/components/${id}.json`,
      registry: found,
      examples: sources,
    })
  }
  json(`api/components/${id}.json`, {
    schema: 1,
    version,
    id,
    title,
    summary,
    status: data.status,
    group: groupOf(id),
    documentation: { markdown: markdownUrl(['components', id]), html: `${siteUrl}/en/components/${id}` },
    platforms: Object.fromEntries(
      on.map((platform) => [
        platform,
        { reference: platformReference(id, platform), registry_status: entries[platform]?.status ?? null },
      ]),
    ),
    registry_adapters: Object.keys(entries).length
      ? Object.fromEntries(Object.entries(entries).map(([key, e]) => [key, e.status]))
      : null,
    adapter_status: adapterStatus[id] ?? null,
    ...known_error,
    contract: data,
  })
  return {
    id,
    title,
    summary,
    group: groupOf(id),
    status: data.status,
    platforms: on,
    registry: Object.keys(entries).length > 0,
    json: `${siteUrl}/api/components/${id}.json`,
    markdown: markdownUrl(['components', id]),
  }
})

json('api/components.json', {
  schema: 1,
  library: 'iSPA Element',
  version,
  documentation: `${siteUrl}/llms.txt`,
  platform_reference: `${siteUrl}/api/components/{id}/{platform}.json`,
  platforms: platformInfo,
  components: index,
})

// llms.txt and the whole text.
const line = (p) => `- [${p.title}](${markdownUrl(p.slug)}): ${p.description}`
const under = (prefix) => pages.filter((p) => p.key.startsWith(prefix))
const guides = [...pages.filter((p) => p.key === ''), ...under('getting-started/'), ...under('guides/')]
const summary =
  'iSPA Element is an open source (MIT) component library for admin interfaces, websites and phone apps, for Vue, Laravel Blade, React, Astro, Svelte, plain HTML, Shopify, Mendix, React Native and Flutter.'

files.set(
  'llms.txt',
  `# iSPA Element

> ${summary}

This documentation describes version ${version}. Releases use calendar versions, and all packages of one release have the same number. Names differ between platforms: do not carry a prop, event or slot from the Vue API to another platform without checking the reference of that platform. The component registry covers ${registry.ids.length} of the ${contracts.length} components.${registry.ids.length < contracts.length ? ' For the others, the contract is the reference.' : ''}

To use a component, read the component index, then \`${siteUrl}/api/components/{id}/{platform}.json\` for your platform (${Object.keys(platforms).join(', ')}).

## The registry in the npm package

\`@ispa-tech/element-contracts\`, at the same version as the adapter, holds the contracts and the registry. ${registry.catalog ? 'Start at `registry/catalog.json`.' : 'This version is entered at `registry/index.json`.'}

${registryReference('en', registry)}

## Start here

${line(pages.find((p) => p.key === 'guides/ai-agents'))}
- [Component index (JSON)](${siteUrl}/api/components.json): every component with its platforms and the addresses of its references.

## Setup

${under('getting-started/').map(line).join('\n')}

## Guides, migration and troubleshooting

${under('guides/')
  .filter((p) => p.key !== 'guides/ai-agents')
  .map(line)
  .join('\n')}
- [Codemod from Ant Design Vue](${repository}/blob/main/packages/codemod/README.md): how to run \`@ispa-tech/element-codemod\` and what it rewrites.

## Whole applications that run

- [Vue admin list](${repository}/tree/main/examples/vue-admin-list): filters, table, edit form, slow and failed requests, two languages.
- [React admin list](${repository}/tree/main/examples/react-admin-list)
- [Next.js](${repository}/tree/main/examples/next)
- [Astro](${repository}/tree/main/examples/astro)
- [SvelteKit](${repository}/tree/main/examples/sveltekit)
- [Laravel and Rust](${repository}/tree/main/examples/laravel-rust)

## Components

${groupOrder
  .flatMap((group) => index.filter((c) => c.group === group))
  .map((c) => `- [${c.title}](${c.markdown}): ${c.summary}`)
  .join('\n')}

## Optional

- [All setup and guide pages in one file](${siteUrl}/llms-guides.txt)
- [All guide and component pages in one file](${siteUrl}/llms-full.txt)
${pages
  .filter((p) => p.key === 'components' || p.key === 'credits')
  .map(line)
  .join('\n')}
`,
)

const whole = (title, list) =>
  `# iSPA Element ${version}: ${title}\n\n> ${summary}\n\n${list.map((p) => `Source: ${markdownUrl(p.slug)}\n\n${p.markdown}`).join('\n')}`
files.set('llms-guides.txt', whole('setup and guides', guides))
files.set('llms-full.txt', whole('setup, guides and components', [...guides, ...under('components/')]))

for (const [file, content] of files) {
  if (content.includes('[object Object]')) throw new Error(`${file} contains "[object Object]"`)
}

function filesUnder(name) {
  const full = path.join(out, name)
  if (!fs.existsSync(full)) return []
  if (!fs.statSync(full).isDirectory()) return [name]
  return fs.readdirSync(full).flatMap((child) => filesUnder(`${name}/${child}`))
}

if (process.argv.includes('--check')) {
  const present = owned.flatMap(filesUnder)
  const stale = [
    ...[...files].filter(([file, content]) => !present.includes(file) || fs.readFileSync(path.join(out, file), 'utf8') !== content).map(([file]) => file),
    ...present.filter((file) => !files.has(file)),
  ]
  if (stale.length) {
    console.error(`${stale.length} generated files are stale, run "npm run build:ai": ${stale.slice(0, 10).join(' ')}`)
    process.exit(1)
  }
  console.log(`ai files: up to date (${files.size})`)
} else {
  for (const name of owned) fs.rmSync(path.join(out, name), { recursive: true, force: true })
  for (const [file, content] of files) {
    fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true })
    fs.writeFileSync(path.join(out, file), content)
  }
  const size = (test) => {
    const list = [...files].filter(([file]) => test(file)).map(([, content]) => Buffer.byteLength(content))
    const total = list.reduce((a, b) => a + b, 0)
    return { files: list.length, bytes: total, tokens: Math.round(total / 4), largest: Math.max(...list) }
  }
  console.table({
    'llms.txt': size((f) => f === 'llms.txt'),
    'llms-guides.txt': size((f) => f === 'llms-guides.txt'),
    'llms-full.txt': size((f) => f === 'llms-full.txt'),
    'en/**/*.md guides': size((f) => f.startsWith('en/') && !f.startsWith('en/components')),
    'en/components*.md': size((f) => f.startsWith('en/components')),
    'api/components.json': size((f) => f === 'api/components.json'),
    'api/components/<id>.json': size((f) => /^api\/components\/[^/]+$/.test(f)),
    'api/components/<id>/<platform>.json': size((f) => /^api\/components\/[^/]+\/[^/]+$/.test(f)),
  })
}
