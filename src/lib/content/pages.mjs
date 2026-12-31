/* global process */
// Every page of the site, as Markdoc source: hand-written guides (src/content/<locale>/**/page.md) and the
// component pages generated from the contracts. Synchronous on purpose: it also runs inside the search loader.
import * as fs from 'fs'
import * as path from 'path'
import yaml from 'js-yaml'

import { loadContracts, titleCase } from './contracts.mjs'
import { componentPageMarkdown } from './component-page.mjs'
import { groupOf, groupOrder } from './groups.mjs'
import { labels } from './labels.mjs'
import { patternGallery } from './patterns.mjs'
import { registryReference } from './registry.mjs'

export const locales = ['en', 'vi', 'es']
export const defaultLocale = 'en'

const contentRoot = path.join(process.cwd(), 'src', 'content')

function readGenerated(name) {
  const file = path.join(process.cwd(), 'src', 'generated', name)
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}
}

function collectGuides(dir, base = dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return collectGuides(full, base)
    if (entry.name !== 'page.md') return []
    const rel = path.relative(base, dir)
    return [rel === '' ? [] : rel.split(path.sep)]
  })
}

export function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/)
  return match ? (yaml.load(match[1]) ?? {}) : {}
}

const key = (slug) => slug.join('/')

function componentsIndexMarkdown(locale) {
  const L = labels[locale] ?? labels.en
  const contracts = loadContracts()
  const out = [
    '---',
    `title: ${L.componentsTitle}`,
    `description: "${L.componentsDescription(contracts.length)}"`,
    '---',
    '',
    L.componentsIntro(contracts.length),
    '',
    '{% component-filter /%}',
    '',
  ]
  for (const group of groupOrder) {
    const inGroup = contracts.filter((c) => groupOf(c.id) === group)
    if (!inGroup.length) continue
    out.push(`## ${L.groups[group] ?? group}`, '', `{% component-list ids="${inGroup.map((c) => c.id).join(' ')}" %}`, '')
    for (const c of inGroup) {
      const summary = readOverride(locale, c.id)?.summary ?? c.summary
      out.push(`- [${c.title}](/components/${c.id}): ${summary}`)
    }
    out.push('', '{% /component-list %}', '')
  }
  return out.join('\n')
}

/** Translated prose of one component: src/content/<locale>/components/<id>.md, or null. */
function readOverride(locale, id) {
  if (locale === defaultLocale) return null
  const file = path.join(contentRoot, locale, 'components', `${id}.md`)
  if (!fs.existsSync(file)) return null
  const raw = fs.readFileSync(file, 'utf8')
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
  if (!match) throw new Error(`${file} has no front-matter`)
  const data = yaml.load(match[1]) ?? {}
  return { summary: data.summary, keyboard: data.keyboard, reduced: data.reduced, body: match[2].trim() }
}

// Shown above the English text of a page that has no translation yet. `lang` marks the notice itself on a page
// whose body is marked as English (see isRealPage).
const notices = {
  vi: {
    title: 'Bản tiếng Việt đang được biên soạn',
    text: 'Trang này chưa có bản tiếng Việt, nên bạn đang xem bản tiếng Anh.',
  },
  es: {
    title: 'Traducción al español en preparación',
    text: 'Esta página aún no está disponible en español, así que estás viendo la versión en inglés.',
    lang: 'es',
  },
}

function withNotice(markdown, locale) {
  const { title, text, lang } = notices[locale]
  const callout = `{% callout title="${title}"${lang ? ` lang="${lang}"` : ''} %}\n${text}\n{% /callout %}\n\n`
  return markdown.replace(/^(---\s*\n[\s\S]*?\n---\s*\n?)/, `$1\n${callout}`)
}

// Locales whose fallback pages are left out of search engines and of the search. Vietnamese is not one of them:
// its pages stay listed and self-canonical even when they show the English text.
const translatedOnly = new Set(['es'])

/** Whether the page counts as a page of this locale: canonical, hreflang, sitemap and search all ask here.
 *  In a `translatedOnly` locale that takes a guide file, a component override, or the generated components index,
 *  whose texts are all in labels.mjs. */
export function isRealPage(locale, slug) {
  if (!translatedOnly.has(locale)) return true
  if (fs.existsSync(path.join(contentRoot, locale, ...slug, 'page.md'))) return true
  if (slug[0] !== 'components') return false
  if (slug.length === 1) return true
  return slug.length === 2 && fs.existsSync(path.join(contentRoot, locale, 'components', `${slug[1]}.md`))
}

/** All slugs, each one served in every locale. */
export function listSlugs() {
  const slugs = new Map()
  for (const locale of locales) {
    for (const slug of collectGuides(path.join(contentRoot, locale))) slugs.set(key(slug), slug)
  }
  slugs.set('components', ['components'])
  for (const c of loadContracts()) slugs.set(`components/${c.id}`, ['components', c.id])
  return [...slugs.values()]
}

/** @returns {{ markdown: string, frontmatter: any } | null} */
export function getPage(locale, slug) {
  const read = (loc) => {
    const file = path.join(contentRoot, loc, ...slug, 'page.md')
    return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
  }

  let markdown = read(locale)
  if (!markdown && locale !== defaultLocale) {
    const fallback = read(defaultLocale)
    markdown = fallback && withNotice(fallback, locale)
  }

  if (!markdown && slug[0] === 'components') {
    if (slug.length === 1) {
      markdown = componentsIndexMarkdown(locale)
    } else if (slug.length === 2) {
      const contract = loadContracts().find((c) => c.id === slug[1])
      if (contract) {
        const override = readOverride(locale, contract.id)
        markdown = componentPageMarkdown(
          contract,
          readGenerated('examples.json')[contract.id],
          readGenerated('platforms.json')[contract.id] ?? ['vue'],
          override ? locale : 'en',
          override,
        )
        // Without a translated override the page is the English one, with the notice.
        if (locale !== defaultLocale && !override) markdown = withNotice(markdown, locale)
      }
    }
  }

  // An English fallback keeps its generated tables in English too.
  const textLocale = isRealPage(locale, slug) ? locale : defaultLocale
  markdown = markdown?.replace('{% registry-reference /%}', () => registryReference(textLocale)).replace('{% pattern-gallery /%}', patternGallery)

  return markdown ? { markdown, frontmatter: parseFrontmatter(markdown) } : null
}

/** Sidebar data for the component pages. */
export function getComponentNav() {
  // In the order of the groups: the sidebar takes its group order from this list.
  return loadContracts()
    .map((c) => ({ id: c.id, title: c.title, group: groupOf(c.id), status: c.data.status }))
    .sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group))
}

export { titleCase }
