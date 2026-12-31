// The names of a component on each web platform, for its page: from the registry of the library, which reads them
// from the source of each package. The tables of a contract have the names of Vue and Blade alone, so a React
// developer would look for `modelValue` where the prop is `open`.
/* global process */
import * as fs from 'fs'
import * as path from 'path'

import { corrections } from './corrections.mjs'
import { loadContracts } from './contracts.mjs'

export const webPlatforms = ['vue', 'blade', 'react', 'html', 'svelte', 'astro']

const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
const nothing = (value) => value === undefined || value === 'undefined'

/** What a listener gets, from the lines of the source that send the event. */
function payload(event, props, name) {
    const calls = event.calls ?? []
    if (event.type) return event.type
    // An event of `v-model` has the type of its prop.
    const model = name.startsWith('update:') && props?.[name.slice(7)]?.type
    if (model) return `(value: ${model})`
    if (!calls.some((call) => /new (Custom)?Event|\$dispatch|request\(/.test(call))) {
        return [...new Set(calls.map((call) => call.replace('$event', 'event')))].join(' | ')
    }
    // An event of the page: only its `detail` says something to a reader.
    const detail = [...calls, ...(event.via ?? [])].map((call) => call.match(/detail: (\{[^{}]*\})/)?.[1]).find(Boolean)
    return detail ? `event.detail: ${detail.replace(/: [^,}]+/g, '')}` : ''
}

// The comments of the Blade views begin with a list of the props and slots, which the tables have, and end with notes
// for the people who work on the library.
function paragraphs(doc) {
    const text = doc
        .replace(/Ported from [^\n]*License[^\n]*\n?/g, '')
        .replace(/\s+/g, ' ')
        .replace(/^What it does: .*?How to use it: .*?\.(?= [A-Z`]|$)/, '')
        .replace(/(Footprint|Vue twin): .*?[a-z0-9)]\.(?= [A-Z`]|$)/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    // Sentences, not cut inside of code.
    const sentences = text.match(/(?:`[^`]*`|[^`.]|\.(?! [A-Z`]))+\.?/g)?.map((sentence) => sentence.trim()).filter((sentence) => /\w/.test(sentence)) ?? []
    const out = []
    for (const sentence of sentences) {
        if (out.length && out.at(-1).length + sentence.length < 320 && !sentence.startsWith('Not supported')) out[out.length - 1] += ` ${sentence}`
        else out.push(sentence)
    }
    return out
}

function read(platform, id) {
    const file = path.join(process.cwd(), 'src/generated/registry', platform, `${id}.json`)
    if (!fs.existsSync(file)) return null
    const entry = JSON.parse(fs.readFileSync(file, 'utf8'))
    return entry.use && entry.signatures ? entry : null
}

/**
 * One component on each web platform that has it.
 * @returns {Record<string, {
 *   import: string | null, use: string, doc: string[], types: { name: string, text: string, exported: boolean }[],
 *   differences: { concept: string, from: string, to: string, note: string }[],
 *   props: Row[], events: Row[], slots: Row[], methods: Row[] }>}
 * @typedef {{ name: string, type: string, default?: string, required?: boolean, doc?: string }} Row
 */
export function componentReference(id) {
    const contract = loadContracts().find((item) => item.id === id)
    const declared = contract.data.api.props ?? {}
    const order = [...Object.keys(declared), ...(contract.data.api.events ?? []), ...(contract.data.api.slots ?? [])]
    const rank = (name) => (order.includes(name) ? order.indexOf(name) : order.length)

    return Object.fromEntries(
        webPlatforms.flatMap((platform) => {
            const entry = read(platform, id)
            if (!entry) return []
            const { signatures } = entry
            const blade = platform === 'blade'
            const rows = (items, row) =>
                Object.entries(items ?? {})
                    .sort(([a], [b]) => rank(a) - rank(b))
                    .map(([name, item]) => ({ name, ...row(name, item), ...(item.doc && { doc: item.doc.replace(/\s+/g, ' ') }) }))

            // The contract knows the values and, for Blade, the types: its names are those of these two platforms.
            const type = (name, prop) => {
                const known = platform === 'vue' || blade ? declared[name] : undefined
                const without = entry.unsupported_values?.[name] ?? []
                const values = known?.values?.filter((value) => !without.includes(value)).map((value) => (typeof value === 'string' ? `'${value}'` : String(value)))
                if (values?.length && (blade || !prop.type || prop.type === 'string')) return values.join(' | ')
                return prop.type ?? known?.type ?? ''
            }
            const initial = (name, prop) => {
                if (platform === 'blade' && contract.defaults?.[name]) return contract.defaults[name].replaceAll('`', '')
                return nothing(prop.default) ? undefined : prop.default
            }

            return [
                [
                    platform,
                    {
                        import: entry.import ?? null,
                        use: entry.use,
                        // A comment that the site corrects is not shown (see corrections.mjs).
                        doc: signatures.doc && !Object.hasOwn(corrections, id) ? paragraphs(signatures.doc) : [],
                        differences: (entry.mapping ?? [])
                            .filter(({ status, contract: from, note, name }) => from && !['equivalent', 'unknown'].includes(status) && (note || name !== from))
                            .map(({ concept, contract: from, status, name, note }) => ({
                                concept,
                                from,
                                to: status === 'unsupported' ? '' : [name ?? []].flat().map((item) => (blade && !item.startsWith('ispa-') ? kebab(item) : item)).join(', '),
                                note: note ?? '',
                            })),
                        props: rows(signatures.props, (name, prop) => ({
                            type: type(name, prop),
                            default: initial(name, prop),
                            ...(prop.required && { required: true }),
                        })).map((row) => (blade ? { ...row, name: kebab(row.name) } : row)),
                        events: rows(signatures.events, (name, event) => ({ type: payload(event, signatures.props, name) })),
                        slots: rows(signatures.slots, (name, slot) => ({ type: slot.type ?? (slot.props?.length ? `{ ${slot.props.join(', ')} }` : '') })),
                        methods: rows(
                            Object.fromEntries(Object.entries({ ...signatures.functions, ...signatures.exposed }).map(([name, item]) => [name, typeof item === 'string' ? { type: item } : item])),
                            (name, item) => ({ type: item.type ?? '' })
                        ),
                        types: Object.entries(signatures.types ?? {}).map(([name, text]) => ({
                            name,
                            text: typeof text === 'string' ? text : (text.type ?? ''),
                            exported: Boolean(signatures.importable?.[name.replace(/<.*/, '')]),
                        })),
                    },
                ],
            ]
        })
    )
}
