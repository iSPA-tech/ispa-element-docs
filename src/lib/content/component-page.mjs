// Turns one contract into the Markdoc source of its component page.
import { groupOf } from './groups.mjs'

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

function replacesSection(replaces) {
  const parts = [`Replaces ${code(replaces.antd)}.\n`]
  parts.push(mapping('Props', replaces.props))
  parts.push(mapping('Events', replaces.events))
  parts.push(mapping('Slots', replaces.slots))

  const values = Object.entries(replaces.values ?? {})
  if (values.length) {
    const rows = values.flatMap(([prop, map]) =>
      Object.entries(map).map(([from, to]) => [code(prop), from === '*' ? 'any other value' : code(from), code(to)]),
    )
    parts.push(`**Prop values**\n\n${table(['Prop', 'ant-design-vue value', 'iSPA Element value'], rows)}\n`)
  }
  const adds = Object.entries(replaces.adds ?? {})
  if (adds.length) {
    parts.push(`The codemod adds ${adds.map(([k, v]) => `${code(k + '="' + v + '"')}`).join(', ')}.\n`)
  }
  if (replaces.unsupported?.length) {
    parts.push(`Not supported (the codemod leaves a marker): ${list(replaces.unsupported)}.\n`)
  }
  return parts.filter(Boolean).join('\n')
}

/** @param {{ id: string, title: string, data: any, body: string }} contract
 *  @param {{ vue: Record<string,string>, blade: Record<string,string> } | undefined} examples */
export function componentPageMarkdown(contract, examples) {
  const { id, title, data, body } = contract
  const out = []
  const summary = String(data.summary).replace(/"/g, '\\"')

  out.push(
    '---',
    `title: ${title}`,
    `description: "${summary}"`,
    '---',
    '',
    `${data.summary}`,
    '',
    `{% status value="${data.status}" group="${groupOf(id)}" /%}`,
    '',
  )

  const names = [...new Set([...Object.keys(examples?.vue ?? {}), ...Object.keys(examples?.blade ?? {})])].sort(
    (a, b) => (a === 'basic' ? -1 : b === 'basic' ? 1 : a.localeCompare(b)),
  )
  if (names.length) {
    out.push('## Examples', '')
    for (const name of names) out.push(`{% example id="${id}" name="${name}" /%}`, '')
  }

  // Prose first: it is what a reader wants after the examples. The reference tables follow.
  if (body.replace(/^#\s+.*\n+/, '').trim()) {
    out.push('## Guide', '', demote(body), '')
  }

  out.push('## API', '')
  const props = Object.entries(data.api.props ?? {})
  out.push('### Props', '')
  out.push(
    props.length
      ? table(
          ['Prop', 'Type', 'Default', 'Values'],
          props.map(([name, p]) => [
            code(name) + (p.deprecated_alias ? ` (alias ${code(p.deprecated_alias)})` : ''),
            code(p.type),
            formatDefault(p.default),
            p.values ? list(p.values) : '',
          ]),
        )
      : 'No props.',
    '',
  )
  out.push('### Slots', '', data.api.slots?.length ? list(data.api.slots) : 'No slots.', '')
  out.push('### Events', '', data.api.events?.length ? list(data.api.events) : 'No events.', '')
  if (data.anatomy?.length) {
    out.push('### Anatomy', '', `Parts, as ${code('data-part')} values: ${list(data.anatomy)}.`, '')
  }
  if (data.states?.length) out.push('### States', '', list(data.states), '')

  out.push('## Keyboard', '')
  out.push(
    data.keyboard?.length
      ? table(
          ['Keys', 'Action'],
          data.keyboard.map((row) => [row.keys.map(code).join(' + ').replace(/` \+ `/g, '`, `'), row.action + (row.wraps ? ' (wraps around)' : '')]),
        )
      : 'The component takes no keyboard input of its own.',
    '',
  )

  out.push('## Accessibility', '')
  const aria = []
  if (data.aria?.role) aria.push(`- Role: ${code(data.aria.role)}`)
  if (data.aria?.item_role) aria.push(`- Item role: ${code(data.aria.item_role)}`)
  if (data.aria?.attributes?.length) aria.push(`- Attributes: ${list(data.aria.attributes)}`)
  out.push(aria.length ? aria.join('\n') : 'The component adds no ARIA attributes of its own.', '')

  out.push('## Motion', '')
  out.push(
    data.motion?.length
      ? table(
          ['Part', 'Property', 'Duration', 'Curve', 'Reduced motion'],
          data.motion.map((m) => [code(m.part), list(m.property), code(m.duration), code(m.curve), m.reduced]),
        )
      : 'The component does not animate.',
    '',
  )

  const strings = Object.entries(data.strings ?? {})
  if (strings.length) {
    out.push('## Strings', '', 'Translation keys the component reads. Override them through the locale option of the adapter.', '')
    out.push(table(['Key', 'Default (English)'], strings.map(([k, v]) => [code(k), v])), '')
  }

  const facts = []
  if (data.depends_on?.length) {
    facts.push(`- Depends on: ${data.depends_on.map((d) => `[${d}](/components/${d})`).join(', ')}`)
  }
  facts.push(`- Quality gate: ${list(data.gate ?? [])}`)
  out.push('## Reference', '', facts.join('\n'), '')

  const replaces = [data.replaces, ...(data.also_replaces ?? [])].filter(Boolean)
  if (replaces.length) {
    out.push('## Replacing ant-design-vue', '')
    out.push(
      'The codemod `@ispa-tech/element-codemod` rewrites these usages. See [Migrating from Ant Design Vue](/guides/migrating-from-antd).',
      '',
    )
    for (const r of replaces) out.push(replacesSection(r), '')
  }

  return out.join('\n')
}
