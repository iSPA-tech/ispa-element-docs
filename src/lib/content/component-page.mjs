// Turns one contract into the Markdoc source of its component page.
import { groupOf } from './groups.mjs'
import { labels } from './labels.mjs'
import { platforms } from './platforms.mjs'
import { componentReference } from './reference.mjs'
import { componentRelations } from './related.mjs'

const esc = (value) => String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ')
const code = (value) => '`' + String(value).replace(/`/g, "'") + '`'
const list = (items) => items.map(code).join(', ')

function formatDefault(value) {
  if (value === undefined) return ''
  if (value === null) return code('null')
  if (typeof value === 'string') return code(value === '' ? "''" : value)
  return code(JSON.stringify(value))
}

function table(head, rows) {
  const line = (cells) => `| ${cells.map(esc).join(' | ')} |`
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n')
}

// Body headings drop one level (h2 -> h3) so the generated sections stay the h2 outline of the page.
function demote(body) {
  let inFence = false
  return body
    .replace(/^#\s+.*\n+/, '')
    // A contract links another one by its file name; the site has a page for it.
    .replace(/\]\(([a-z0-9-]+)\.md(#[^)]*)?\)/g, '](/components/$1$2)')
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) inFence = !inFence
      return !inFence && /^#{2,5}\s/.test(line) ? '#' + line : line
    })
    .join('\n')
}

/** @param {{ id: string, title: string, data: any, summary: string, body: string, defaults?: Record<string, string> }} contract
 *  @param {Record<string, Record<string, string>> | undefined} examples the sources by platform and name
 *  @param {string[]} on the platforms that have the component
 *  @param {'en'|'vi'|'es'} locale
 *  @param {{ summary?: string, body?: string, keyboard?: string[], reduced?: string[] } | null} override
 *         translated prose of one component (src/content/<locale>/components/<id>.md); everything else stays as in the contract */
export function componentPageMarkdown(contract, examples, on, locale = 'en', override = null) {
  const L = labels[locale] ?? labels.en
  const { id, title, data } = contract
  const body = override?.body ?? contract.body
  const summaryText = override?.summary ?? contract.summary
  const out = []
  const summary = String(summaryText).replace(/"/g, '\\"')
  const group = L.groups[groupOf(id)] ?? groupOf(id)

  out.push(
    '---',
    `title: ${title}`,
    `description: "${summary}"`,
    '---',
    '',
    `${summaryText}`,
    '',
    `{% status value="${data.status}" group="${group}" /%}`,
    '',
    `**${L.availableFor}:** ${on.map((key) => `[${platforms[key].label}](${platforms[key].href})`).join(', ')}`,
    '',
  )

  if (L.notes[id]) out.push(L.notes[id], '')

  if (Object.keys(componentReference(id)).length) out.push(`{% component-use id="${id}" /%}`, '')

  // The examples named `vi` show the Vietnamese texts of a component, so only the Vietnamese pages have them.
  const names = [...new Set(Object.values(examples ?? {}).flatMap((sources) => Object.keys(sources)))]
    .filter((name) => locale === 'vi' || name !== 'vi')
    .sort((a, b) => (a === 'basic' ? -1 : b === 'basic' ? 1 : a.localeCompare(b)))
  if (names.length) {
    out.push(`## ${L.examples}`, '')
    if (Object.keys(examples).length > 1) out.push(`{% platform-switch id="${id}" /%}`, '')
    for (const name of names) out.push(`{% example id="${id}" name="${name}" /%}`, '')
  }

  const { patterns, applications } = componentRelations(id)
  if (patterns.length || applications.length) {
    const link = ({ label, href, framework }) => `[${label}](${href})` + (framework ? ` (${framework})` : '')
    out.push(`## ${L.inUse}`, '')
    // A button is in nearly every pattern: a list of all of them helps nobody.
    if (patterns.length) out.push(`- ${L.inPatterns}: ${patterns.length > 10 ? L.manyPatterns(patterns.length) : patterns.map(link).join('; ')}.`)
    if (applications.length) out.push(`- ${L.inApplications}: ${applications.map(link).join(', ')}.`)
    out.push('')
  }

  // Prose first: it is what a reader wants after the examples. The reference tables follow.
  if (body.replace(/^#\s+.*\n+/, '').trim()) {
    out.push(`## ${L.guide}`, '', demote(body), '')
  }

  // A section with nothing in it is left out: the page lists only what the component has on some platform. The table
  // in the text is that of the contract; the page shows the names of the platform that the reader has chosen.
  const api = []
  const reference = Object.values(componentReference(id))
  const section = (part, title, content) => {
    if (!content && !reference.some((entry) => entry[part].length)) return
    api.push(`### ${title}`, '', `{% component-api id="${id}" part="${part}" %}`, '', ...(content ? [content, ''] : []), '{% /component-api %}', '')
  }
  const props = Object.entries(data.api.props ?? {})
  section(
    'props',
    L.props,
    props.length &&
      table(
        [L.prop, L.type, L.default, L.values],
        props.map(([name, p]) => [
          code(name) + (p.deprecated_alias ? ` (${L.alias} ${code(p.deprecated_alias)})` : ''),
          code(p.type),
          contract.defaults?.[name] ?? formatDefault(p.default),
          p.values ? list(p.values) : '',
        ]),
      ),
  )
  section('events', L.events, data.api.events?.length && list(data.api.events))
  section('slots', L.slots, data.api.slots?.length && list(data.api.slots))
  section('methods', L.methods, '')
  if (data.anatomy?.length) api.push(`### ${L.anatomy}`, '', L.anatomyIntro(list(data.anatomy)), '')
  if (data.states?.length) api.push(`### ${L.states}`, '', list(data.states), '')
  if (api.length) out.push(`## ${L.api}`, '', `{% component-notes id="${id}" /%}`, '', ...api)

  if (data.keyboard?.length) {
    out.push(
      `## ${L.keyboard}`,
      '',
      table(
        [L.keys, L.action],
        data.keyboard.map((row, index) => [
          row.keys.map(code).join(', '),
          (override?.keyboard?.[index] ?? row.action) + (row.wraps ? L.wraps : ''),
        ]),
      ),
      '',
    )
  }

  const aria = []
  if (data.aria?.role) aria.push(`- ${L.role}: ${code(data.aria.role)}`)
  if (data.aria?.item_role) aria.push(`- ${L.itemRole}: ${code(data.aria.item_role)}`)
  if (data.aria?.attributes?.length) aria.push(`- ${L.attributes}: ${list(data.aria.attributes)}`)
  if (aria.length) out.push(`## ${L.accessibility}`, '', aria.join('\n'), '')

  if (data.motion?.length) {
    out.push(
      `## ${L.motion}`,
      '',
      table(
        [L.part, L.property, L.duration, L.curve, L.reduced],
        data.motion.map((m, index) => [
          code(m.part),
          list(m.property),
          code(m.duration),
          code(m.curve),
          override?.reduced?.[index] ?? m.reduced,
        ]),
      ),
      '',
    )
  }

  const strings = Object.entries(data.strings ?? {})
  if (strings.length) {
    out.push(`## ${L.strings}`, '', L.stringsIntro, '')
    out.push(table([L.key, L.defaultEnglish], strings.map(([k, v]) => [code(k), v])), '')
  }

  const facts = []
  if (data.depends_on?.length) {
    facts.push(`- ${L.dependsOn}: ${data.depends_on.map((d) => `[${d}](/components/${d})`).join(', ')}`)
  }
  facts.push(`- ${L.gate}: ${list(data.gate ?? [])}`)
  out.push(`## ${L.reference}`, '', facts.join('\n'), '')

  return out.join('\n')
}
