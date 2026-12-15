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

function mapping(title, entries) {
  const rows = Object.entries(entries ?? {})
  return rows.length ? `**${title}**\n\n${table(['ant-design-vue', 'iSPA Element'], rows.map(([a, b]) => [code(a), code(b)]))}\n` : ''
}

function replacesSection(replaces, L) {
  const parts = [`${L.replacesTag(code(replaces.antd))}\n`]
  parts.push(mapping(L.props, replaces.props))
  parts.push(mapping(L.events, replaces.events))
  parts.push(mapping(L.slots, replaces.slots))

  const values = Object.entries(replaces.values ?? {})
  if (values.length) {
    const rows = values.flatMap(([prop, map]) =>
      Object.entries(map).map(([from, to]) => [code(prop), from === '*' ? L.anyOther : code(from), code(to)]),
    )
    parts.push(`**${L.propValues}**\n\n${table([L.prop, L.antValue, L.elementValue], rows)}\n`)
  }
  const adds = Object.entries(replaces.adds ?? {})
  if (adds.length) {
    parts.push(`${L.codemodAdds(adds.map(([k, v]) => `${code(k + '="' + v + '"')}`).join(', '))}\n`)
  }
  if (replaces.unsupported?.length) {
    parts.push(`${L.unsupported(list(replaces.unsupported))}\n`)
  }
  return parts.filter(Boolean).join('\n')
}

/** @param {{ id: string, title: string, data: any, body: string }} contract
 *  @param {{ vue: Record<string,string>, blade: Record<string,string> } | undefined} examples
 *  @param {'en'|'vi'} locale
 *  @param {{ summary?: string, body?: string, keyboard?: string[], reduced?: string[] } | null} override
 *         translated prose of one component (src/content/vi/components/<id>.md); everything else stays as in the contract */
export function componentPageMarkdown(contract, examples, locale = 'en', override = null) {
  const L = labels[locale] ?? labels.en
  const { id, title, data } = contract
  const body = override?.body ?? contract.body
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

  out.push(`## ${L.api}`, '')
  const props = Object.entries(data.api.props ?? {})
  out.push(`### ${L.props}`, '')
  out.push(
    props.length
      ? table(
          [L.prop, L.type, L.default, L.values],
          props.map(([name, p]) => [
            code(name) + (p.deprecated_alias ? ` (${L.alias} ${code(p.deprecated_alias)})` : ''),
            code(p.type),
            formatDefault(p.default),
            p.values ? list(p.values) : '',
          ]),
        )
      : L.noProps,
    '',
  )
  out.push(`### ${L.slots}`, '', data.api.slots?.length ? list(data.api.slots) : L.noSlots, '')
  out.push(`### ${L.events}`, '', data.api.events?.length ? list(data.api.events) : L.noEvents, '')
  if (data.anatomy?.length) out.push(`### ${L.anatomy}`, '', L.anatomyIntro(list(data.anatomy)), '')
  if (data.states?.length) out.push(`### ${L.states}`, '', list(data.states), '')

  out.push(`## ${L.keyboard}`, '')
  out.push(
    data.keyboard?.length
      ? table(
          [L.keys, L.action],
          data.keyboard.map((row, index) => [
            row.keys.map(code).join(', '),
            (override?.keyboard?.[index] ?? row.action) + (row.wraps ? L.wraps : ''),
          ]),
        )
      : L.noKeyboard,
    '',
  )

  out.push(`## ${L.accessibility}`, '')
  const aria = []
  if (data.aria?.role) aria.push(`- ${L.role}: ${code(data.aria.role)}`)
  if (data.aria?.item_role) aria.push(`- ${L.itemRole}: ${code(data.aria.item_role)}`)
  if (data.aria?.attributes?.length) aria.push(`- ${L.attributes}: ${list(data.aria.attributes)}`)
  out.push(aria.length ? aria.join('\n') : L.noAria, '')

  out.push(`## ${L.motion}`, '')
  out.push(
    data.motion?.length
      ? table(
          [L.part, L.property, L.duration, L.curve, L.reduced],
          data.motion.map((m, index) => [
            code(m.part),
            list(m.property),
            code(m.duration),
            code(m.curve),
            override?.reduced?.[index] ?? m.reduced,
          ]),
        )
      : L.noMotion,
    '',
  )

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

  const replaces = [data.replaces, ...(data.also_replaces ?? [])].filter(Boolean)
  if (replaces.length) {
    out.push(`## ${L.replacing}`, '')
    out.push(L.replacingIntro(`[${L.migrationTitle}](/guides/migrating-from-antd)`), '')
    for (const r of replaces) out.push(replacesSection(r, L), '')
  }

  return out.join('\n')
}
