// Reads the patterns of ispa-element for the gallery: the list of its build (patterns.json), and the text and the code of each one.
import { readFileSync } from 'node:fs'
import path from 'node:path'

const repository = 'https://github.com/iSPA-tech/ispa-element/blob/main'
const languages = ['vue', 'react', 'blade']
// What the gallery shows of a pattern, in this order. The other sections are for a person who changes it.
const shown = ['Which one', 'Dependencies', 'Behaviour', 'Known limits', 'Accessibility', 'Common mistakes', 'Routers']

/** The `##` sections of a Markdown text. */
export function sectionsOf(markdown) {
    const parts = markdown.split(/^## (.+)$/m).slice(1)
    return Object.fromEntries(parts.flatMap((title, index) => (index % 2 ? [] : [[title.trim(), parts[index + 1].trim()]])))
}

/** The patterns name commands of the skill for coding agents (`lookup ...`). A reader of the site gets the page that says the same. */
export function forReaders(text) {
    return text.replace(/`lookup (pattern|contract|show) ([\w-]+)(?: --\w+)?`/g, (_, kind, name) =>
        kind === 'pattern' ? `[${name}](#${name})` : `[the page of ${name}](/components/${name})`
    )
}

export function patternData(built, library) {
    const folder = path.join(library, built.source)
    const sources = {}
    const patterns = built.patterns.map(({ id, title, summary, group, adapters }) => {
        const text = readFileSync(path.join(folder, id, 'pattern.md'), 'utf8')
        const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
        // One `key: value` a line. It is not YAML: a value may have a colon.
        const facts = Object.fromEntries(front.split('\n').map((line) => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()]))
        const listOf = (value) => value?.match(/^\[(.*)\]$/)?.[1].split(',').map((item) => item.trim()) ?? []
        // A link to another file of the library goes to its repository.
        const absolute = (all, target) => `](${repository}/${path.posix.join(built.source, id, target)})`
        const sections = sectionsOf(forReaders(body.replace(/\]\((\.[^)\s]+)\)/g, absolute)))
        const unknown = Object.keys(sections).filter((name) => !shown.includes(name))
        if (unknown.length) throw new Error(`${id}: the gallery does not know the section ${unknown.join(', ')} (scripts/patterns.mjs)`)
        if (!built.groups.includes(group)) throw new Error(`${id}: there is no group ${group}`)

        const frameworks = Object.fromEntries(
            languages.flatMap((language) => {
                const adapter = adapters[language]
                if (!adapter) return []
                sources[id] = sources[id] ?? {}
                sources[id][language] = adapter.files.map((file) => ({ name: path.basename(file), code: readFileSync(path.join(folder, file), 'utf8') }))
                return [[language, { live: adapter.live, preview: adapter.preview, components: listOf(facts[language]) }]]
            })
        )
        // Why there is no version for a framework, in the words of the pattern.
        const without = languages.flatMap((language) => facts[`no_${language}`] ?? [])
        return { id, title, summary, group, frameworks, without, sections: shown.flatMap((name) => (sections[name] ? [{ title: name, text: sections[name] }] : [])) }
    })
    return { list: { version: built.version, groups: built.groups, patterns }, sources }
}
