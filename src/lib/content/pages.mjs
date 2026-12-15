/* global process */
// Every page of the site, as Markdoc source: hand-written guides (src/content/<locale>/**/page.md) and the
// component pages generated from the contracts. Synchronous on purpose: it also runs inside the search loader.
import * as fs from 'fs'
import * as path from 'path'
import yaml from 'js-yaml'

import { loadContracts, titleCase } from './contracts.mjs'
import { componentPageMarkdown } from './component-page.mjs'
import { groupOf, groupOrder } from './groups.mjs'

export const locales = ['en', 'vi']
export const defaultLocale = 'en'

const contentRoot = path.join(process.cwd(), 'src', 'content')

function readExamples() {
  const file = path.join(process.cwd(), 'src', 'generated', 'examples.json')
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

function componentsIndexMarkdown() {
  const contracts = loadContracts()
  const out = [
    '---',
    'title: Components',
    `description: "${contracts.length} components with Vue and Blade + Alpine adapters, each with a behavior contract."`,
    '---',
    '',
    `${contracts.length} components, each with a Vue adapter and, where marked, a Blade + Alpine adapter. Every page is generated from the component's behavior contract, so the props, keyboard map, ARIA attributes and motion on the page are the ones the quality gate checks.`,
    '',
  ]
  for (const group of groupOrder) {
    const inGroup = contracts.filter((c) => groupOf(c.id) === group)
    if (!inGroup.length) continue
    out.push(`## ${group}`, '')
    for (const c of inGroup) out.push(`- [${c.title}](/components/${c.id}): ${c.data.summary}`)
    out.push('')
  }
  return out.join('\n')
}

const vietnameseNotice =
  '{% callout title="Bản tiếng Việt đang được biên soạn" %}\nTrang này chưa có bản tiếng Việt, nên bạn đang xem bản tiếng Anh.\n{% /callout %}\n\n'

function withNotice(markdown) {
  return markdown.replace(/^(---\s*\n[\s\S]*?\n---\s*\n?)/, `$1\n${vietnameseNotice}`)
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
    markdown = fallback && withNotice(fallback)
  }

  if (!markdown && slug[0] === 'components') {
    if (slug.length === 1) markdown = componentsIndexMarkdown()
    else if (slug.length === 2) {
      const contract = loadContracts().find((c) => c.id === slug[1])
      if (contract) markdown = componentPageMarkdown(contract, readExamples()[contract.id])
    }
    if (markdown && locale !== defaultLocale) markdown = withNotice(markdown)
  }

  return markdown ? { markdown, frontmatter: parseFrontmatter(markdown) } : null
}

/** Sidebar data for the component pages. */
export function getComponentNav() {
  return loadContracts().map((c) => ({ id: c.id, title: c.title, group: groupOf(c.id), status: c.data.status }))
}

export { titleCase }
