// Markdoc to static HTML without React: the same tags as src/markdoc/tags.js, as what a page on a disk can show.
import Markdoc from '@markdoc/markdoc'
import { slugifyWithCounter } from '@sindresorhus/slugify'

import { resolveHref } from './links.mjs'
import { fill, strings } from './strings.mjs'

const { Tag } = Markdoc
const el = (name, attributes = {}, ...children) => new Tag(name, attributes, children.flat().filter((child) => child !== null && child !== undefined && child !== false))
const isTag = (node) => Tag.isTag(node)

export const textOf = (node) => (Array.isArray(node) ? node.map(textOf).join('') : isTag(node) ? textOf(node.children) : typeof node === 'string' ? node : '')

/** A code block. The script adds the copy button, so a page without scripts has no dead button. */
export const codeBlock = (code, language) =>
  el('pre', { tabindex: '0', ...(language && { 'data-language': language }) }, el('code', {}, String(code).trimEnd()))

/** The same code for several platforms, one open at a time. */
function platformTabs(list, open = true) {
  return list.map(({ key, label, blocks }, index) => el('details', { class: 'platform', 'data-platform': key, ...(open && index === 0 && { open: true }) }, el('summary', {}, label), blocks))
}

/** Text that still looks like a tag, such as a tag that is never closed. Code keeps its braces. */
export function stripTags(text, report) {
  return text.replace(/\{%-?\s*\/?\s*([\w-]*)[\s\S]*?(?:%\}|$)/g, (_, name) => {
    report(name || '(without a name)')
    return ''
  })
}

/**
 * @param {string} markdown the Markdoc source of a page
 * @param {{ from: string, locale: string, textLocale: string, known: Set<string>, report: (tag: string) => void, data: any }} page
 *   `report` hears the names of the tags that this file does not know, `textLocale` is the language of the body
 * @returns {{ html: string, sections: { id: string | null, title: string | null, level: number, text: string }[] }}
 */
export function renderPage(markdown, page) {
  const { textLocale, report, data } = page
  const t = strings[textLocale]
  const slugify = slugifyWithCounter()
  const link = (href, ...children) => {
    const target = resolveHref(href, page)
    return el('a', { href: target, ...(/^https?:/.test(target) && { class: 'web' }) }, ...children)
  }
  const names = (ids) => ids.flatMap((id, index) => [index ? ', ' : null, link(`/components/${id}`, id)])
  const scroll = (table) => el('div', { class: 'scroll', tabindex: '0' }, table)
  const attributes = (node, config) => node.transformAttributes(config)
  const children = (node, config) => node.transformChildren(config)

  const missing = (kind) => ({
    selfClosing: true,
    attributes: { name: { type: String }, alt: { type: String }, label: { type: String }, caption: { type: String } },
    transform(node, config) {
      const { alt, label, caption } = attributes(node, config)
      return el('p', { class: 'absent' }, `${kind} ${alt ?? label ?? ''}`, caption ? ` ${caption}` : null)
    },
  })

  const tags = {
    callout: {
      attributes: { title: { type: String }, type: { type: String }, lang: { type: String } },
      transform(node, config) {
        const { title, type = 'note', lang } = attributes(node, config)
        return el('div', { class: `callout ${type}`, ...(lang && { lang }) }, title && el('p', { class: 'callout-title' }, title), children(node, config))
      },
    },
    status: {
      selfClosing: true,
      attributes: { value: { type: String }, group: { type: String } },
      transform(node, config) {
        const { value, group } = attributes(node, config)
        return el('p', { class: 'status' }, el('strong', {}, value), group && ` · ${group}`)
      },
    },
    example: {
      selfClosing: true,
      attributes: { id: { type: String }, name: { type: String } },
      transform(node, config) {
        const { id, name } = attributes(node, config)
        const list = Object.entries(data.platforms).flatMap(([key, { label }]) => {
          const source = data.examples[id]?.[key]?.[name]
          return source === undefined ? [] : [{ key, label, blocks: [codeBlock(source, key)] }]
        })
        return el('div', { class: 'example' }, el('p', { class: 'example-name' }, name), platformTabs(list))
      },
    },
    // The platform is chosen at each example, and the script opens the same one everywhere.
    // The filters of the lists of components and patterns need the scripts of the site: the whole list is shown.
    'pattern-filter': { selfClosing: true, transform: () => null },
    'component-filter': { selfClosing: true, transform: () => null },
    'component-list': { attributes: { ids: { type: String } }, transform: children },
    'platform-switch': { selfClosing: true, attributes: { id: { type: String } }, transform: () => null },
    playground: {
      selfClosing: true,
      transform: () => el('p', { class: 'absent' }, t.playground),
    },
    pattern: {
      attributes: { id: { type: String } },
      transform(node, config) {
        const { id } = attributes(node, config)
        const pattern = data.patterns.patterns.find((item) => item.id === id)
        const list = Object.entries(pattern?.frameworks ?? {}).map(([key, { components }]) => ({
          key,
          label: data.platforms[key]?.label.split(' ')[0] ?? key,
          blocks: [
            ...(data.patternSources[id]?.[key] ?? []).flatMap(({ name, code }) => [el('p', { class: 'file' }, el('code', {}, name)), codeBlock(code, key)]),
            components.length ? el('p', {}, `${t.components}: `, names(components), '.') : null,
          ],
        }))
        return el(
          'section',
          { class: 'pattern' },
          children(node, config),
          platformTabs(list, false),
          el('p', { class: 'small' }, fill(t.tested, data.patterns), ' ', el('span', { lang: 'en' }, (pattern?.without ?? []).join(' '))),
        )
      },
    },
    'component-count': {
      selfClosing: true,
      attributes: { platform: { type: String } },
      transform(node, config) {
        const { platform } = attributes(node, config)
        return String(Object.values(data.platformsOf).filter((list) => list.includes(platform)).length)
      },
    },
    'component-use': {
      selfClosing: true,
      attributes: { id: { type: String } },
      transform(node, config) {
        const rows = data.uses(attributes(node, config).id)
        if (!rows.length) return null
        const cell = (code) => el('td', {}, code ? el('code', {}, code) : '–')
        return scroll(
          el(
            'table',
            {},
            el('thead', {}, el('tr', {}, t.imports.map((head) => el('th', { scope: 'col' }, head)))),
            el('tbody', {}, rows.map((row) => el('tr', {}, el('td', {}, row.label), cell(row.import), cell(row.use)))),
          ),
        )
      },
    },
    'component-notes': { selfClosing: true, attributes: { id: { type: String } }, transform: () => el('p', {}, t.names) },
    // The table of the text has the names of Vue and Blade. The other platforms follow, each one closed.
    'component-api': {
      attributes: { id: { type: String }, part: { type: String } },
      transform(node, config) {
        const { id, part } = attributes(node, config)
        const own = children(node, config)
        const list = Object.entries(data.reference(id) ?? {}).flatMap(([key, entry]) => {
          const rows = entry[part] ?? []
          if (!rows.length || (own.length && (key === 'vue' || key === 'blade'))) return []
          const heads = part === 'props' ? [t.api.name, t.api.type, t.api.default] : [t.api.name, t.api.type]
          const cell = (text) => el('td', {}, text ? el('code', {}, text) : '')
          const table = el(
            'table',
            {},
            el('thead', {}, el('tr', {}, heads.map((head) => el('th', { scope: 'col' }, head)))),
            el('tbody', {}, rows.map((row) => el('tr', {}, cell(row.name), cell(row.type), part === 'props' && cell(row.default)))),
          )
          return [{ key, label: data.platforms[key]?.label ?? key, blocks: [scroll(table)] }]
        })
        return [...own, el('div', { class: 'reference' }, platformTabs(list, false))]
      },
    },
    application: {
      selfClosing: true,
      attributes: { id: { type: String }, alt: { type: String }, brief: { type: Boolean } },
      transform(node, config) {
        const { id, alt, brief } = attributes(node, config)
        const app = data.application(id)
        const a = t.application
        const row = (term, ...content) => el('div', {}, el('dt', {}, term), el('dd', {}, ...content))
        return el(
          'div',
          { class: 'application' },
          el('p', { class: 'absent' }, `${t.picture} ${alt}`),
          el(
            'ul',
            {},
            app.online && el('li', {}, link(app.online, `${a.open}: ${app.name}`)),
            brief && el('li', {}, link(`/showcase/${id}`, `${a.about}: ${app.name}`)),
            el('li', {}, link(app.source, `${a.source}: ${app.name}`)),
          ),
          el(
            'dl',
            {},
            row(a.kind, app.online ? a.live : a.local),
            row(a.madeWith, `${app.madeWith}, iSPA Element ${app.element}`),
            !brief && row(t.components, app.components.flatMap((c, index) => [index ? ', ' : null, link(`/components/${c.id}`, c.title)])),
            !brief && row(a.begin, link(app.starter.href, fill(a.starter, { name: app.starter.label })), ' · ', link(app.guide, a.tutorial)),
          ),
        )
      },
    },
    screenshot: missing(t.picture),
    walkthrough: missing(t.film),
    'quick-links': { transform: (node, config) => el('ul', { class: 'cards' }, children(node, config)) },
    'quick-link': {
      selfClosing: true,
      attributes: { title: { type: String }, description: { type: String }, icon: { type: String }, href: { type: String } },
      transform(node, config) {
        const { title, description, href } = attributes(node, config)
        return el('li', {}, link(href, title), el('br'), description)
      },
    },
    'code-tabs': { attributes: { title: { type: String } }, transform: children },
    'code-tab-item': {
      attributes: { title: { type: String }, type: { type: String } },
      transform: (node, config) => [el('p', { class: 'file' }, attributes(node, config).title), ...children(node, config)],
    },
    'method-color': {
      selfClosing: true,
      attributes: { method: { type: String } },
      transform: (node, config) => el('strong', {}, attributes(node, config).method),
    },
  }

  const nodes = {
    document: { ...Markdoc.nodes.document, render: undefined, transform: children },
    heading: {
      ...Markdoc.nodes.heading,
      transform(node, config) {
        const given = attributes(node, config)
        const content = children(node, config)
        // The id that src/markdoc/nodes.js gives, so that an anchor of the site is one here too.
        const id = given.id ?? slugify(content.filter((child) => typeof child === 'string').join(' '))
        return el(`h${node.attributes.level}`, { id }, content)
      },
    },
    link: { ...Markdoc.nodes.link, transform: (node, config) => link(attributes(node, config).href, ...children(node, config)) },
    table: { ...Markdoc.nodes.table, transform: (node, config) => scroll(el('table', {}, children(node, config))) },
    th: { ...Markdoc.nodes.th, attributes: { ...Markdoc.nodes.th.attributes, scope: { type: String, default: 'col' } } },
    fence: { attributes: { content: { type: String }, language: { type: String } }, transform: (node) => codeBlock(node.attributes.content, node.attributes.language) },
  }

  const ast = Markdoc.parse(markdown)
  for (const node of ast.walk()) {
    if (node.type === 'tag' && !Object.hasOwn(tags, node.tag)) report(node.tag)
  }
  const content = [Markdoc.transform(ast, { nodes, tags, variables: { locale: textLocale } })].flat(Infinity)
  const clean = (node) => {
    if (typeof node === 'string') return node.includes('{%') ? stripTags(node, report) : node
    if (isTag(node) && node.name !== 'code' && node.name !== 'pre') node.children = node.children.flat(Infinity).map(clean)
    return node
  }
  const tree = content.map(clean)
  return { html: Markdoc.renderers.html(tree), sections: collect(tree) }
}

/** The text of a page by its headings, for the search and the table of contents. Example code is left out. */
function collect(tree) {
  const sections = [{ id: null, title: null, level: 1, text: '' }]
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit)
    if (typeof node === 'string') return void (sections.at(-1).text += node)
    if (!isTag(node) || node.name === 'pre' || node.attributes.class === 'example') return
    if (/^h[2-3]$/.test(node.name)) return void sections.push({ id: node.attributes.id, title: textOf(node), level: Number(node.name[1]), text: '' })
    visit(node.children)
    if (/^(p|li|td|th|dt|dd|h\d|summary|br)$/.test(node.name)) sections.at(-1).text += ' '
  }
  visit(tree)
  return sections.map((section) => ({ ...section, text: section.text.replace(/\s+/g, ' ').trim() }))
}
