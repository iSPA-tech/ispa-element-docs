// Turns one contract into the Markdoc source of its component page.
import { groupOf } from './groups.mjs'
import { labels } from './labels.mjs'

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

// The site describes iSPA Element on its own terms: a body section about moving off another library (the contracts
// keep it for the codemod) is left out of the page.
export function withoutMigrationNotes(body) {
  const lines = body.split('\n')
  const out = []
  let skip = 0
  let inFence = false
  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence
    const heading = !inFence && line.match(/^(#{2,6})\s+(.*)$/)
    if (heading) {
      if (skip && heading[1].length <= skip) skip = 0
      if (!skip && /ant-?design|antd/i.test(heading[2])) skip = heading[1].length
    }
    if (!skip) out.push(line)
  }
  return out.join('\n')
}

// Body headings drop one level (h2 -> h3) so the generated sections stay the h2 outline of the page.
function demote(body) {
  let inFence = false
  return body
    .replace(/^#\s+.*\n+/, '')
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) inFence = !inFence
      return !inFence && /^#{2,5}\s/.test(line) ? '#' + line : line
    })
    .join('\n')
}



/** @param {{ id: string, title: string, data: any, body: string }} contract
 *  @param {{ vue: Record<string,string>, blade: Record<string,string> } | undefined} examples
 *  @param {'en'|'vi'} locale
 *  @param {{ summary?: string, body?: string, keyboard?: string[], reduced?: string[] } | null} override
 *         translated prose of one component (src/content/vi/components/<id>.md); everything else stays as in the contract */
export function componentPageMarkdown(contract, examples, locale = 'en', override = null) {
  const L = labels[locale] ?? labels.en
  const { id, title, data } = contract
  const body = withoutMigrationNotes(override?.body ?? contract.body)
  const summaryText = override?.summary ?? data.summary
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
  )

  const names = [...new Set([...Object.keys(examples?.vue ?? {}), ...Object.keys(examples?.blade ?? {})])].sort(
    (a, b) => (a === 'basic' ? -1 : b === 'basic' ? 1 : a.localeCompare(b)),
  )
  if (names.length) {
    out.push(`## ${L.examples}`, '')
    for (const name of names) out.push(`{% example id="${id}" name="${name}" /%}`, '')
  }

  // Prose first: it is what a reader wants after the examples. The reference tables follow.
  if (body.replace(/^#\s+.*\n+/, '').trim()) {
    out.push(`## ${L.guide}`, '', demote(body), '')
  }

  // A section with nothing in it is left out: the page lists only what the component has.
  const api = []
  const props = Object.entries(data.api.props ?? {})
  if (props.length) {
    api.push(
      `### ${L.props}`,
      '',
      table(
        [L.prop, L.type, L.default, L.values],
        props.map(([name, p]) => [
          code(name) + (p.deprecated_alias ? ` (${L.alias} ${code(p.deprecated_alias)})` : ''),
          code(p.type),
          formatDefault(p.default),
          p.values ? list(p.values) : '',
        ]),
      ),
      '',
    )
  }
  if (data.api.slots?.length) api.push(`### ${L.slots}`, '', list(data.api.slots), '')
  if (data.api.events?.length) api.push(`### ${L.events}`, '', list(data.api.events), '')
  if (data.anatomy?.length) api.push(`### ${L.anatomy}`, '', L.anatomyIntro(list(data.anatomy)), '')
  if (data.states?.length) api.push(`### ${L.states}`, '', list(data.states), '')
  if (api.length) out.push(`## ${L.api}`, '', ...api)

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
