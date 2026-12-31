// The controls of the playground and the pattern gallery against the snapshot of the registry in this repository.
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import * as path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { definitions } from '../../src/generated/playground/definitions.ts'
import { problems } from '../../src/generated/playground/registry-check.ts'
import { patternData, sectionsOf } from '../patterns.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8')

test('the playground has no control, name, value or note that the registry does not have', () => {
    assert.equal(definitions.length, 15)
    assert.deepEqual(problems(definitions, (framework, id) => JSON.parse(read(`src/generated/registry/${framework}/${id}.json`)), (id) => read(`src/generated/contracts/${id}.md`)), [])
})

test('each pattern has a group, and each version its preview, its source and known components', () => {
    const { groups, patterns } = JSON.parse(read('src/generated/patterns.json'))
    assert.equal(new Set(patterns.map(({ id }) => id)).size, patterns.length)
    for (const { id, group, frameworks, sections } of patterns) {
        assert.ok(groups.includes(group), id)
        assert.ok(sections.length, id)
        for (const [framework, { preview, components }] of Object.entries(frameworks)) {
            assert.ok(fs.existsSync(path.join(root, 'public/showcase/patterns', preview.split('?')[0])), `${id}: ${preview}`)
            const files = JSON.parse(read(`public/showcase/patterns/sources/${id}.json`))[framework]
            assert.ok(files.length && files.every((file) => file.name && file.code), `${id} in ${framework}`)
            assert.ok(components.length, `${id} in ${framework} names no components`)
            for (const component of components) assert.ok(fs.existsSync(path.join(root, 'src/generated/contracts', `${component}.md`)), `${id}: ${component}`)
        }
    }
})

test('a pattern text is read into its sections, with links to the repository', () => {
    assert.deepEqual(sectionsOf('\n## One\n\n- a\n\n## Two\n\nb\n'), { One: '- a', Two: 'b' })
    const library = fs.mkdtempSync(path.join(root, 'node_modules/.pattern-'))
    try {
        fs.mkdirSync(path.join(library, 'p/x/vue'), { recursive: true })
        fs.writeFileSync(path.join(library, 'p/x/vue/X.vue'), '<template />')
        fs.writeFileSync(path.join(library, 'p/x/pattern.md'), '---\ntitle: X\nvue: [button, table]\nno_react: Not here: a reason.\n---\n\n## Dependencies\n\nSee [it](../../r/up.md).\n')
        const pattern = { id: 'x', title: 'X', summary: 'S', group: 'G', adapters: { vue: { live: true, preview: 'vue.html?pattern=x', files: ['x/vue/X.vue'] } } }
        const { list, sources } = patternData({ version: '1', groups: ['G'], source: 'p', patterns: [pattern] }, library)
        assert.deepEqual(list.patterns[0].frameworks.vue.components, ['button', 'table'])
        assert.deepEqual(list.patterns[0].without, ['Not here: a reason.'])
        assert.equal(list.patterns[0].sections[0].text, 'See [it](https://github.com/iSPA-tech/ispa-element/blob/main/r/up.md).')
        assert.deepEqual(sources, { x: { vue: [{ name: 'X.vue', code: '<template />' }] } })
        assert.throws(() => patternData({ version: '1', groups: [], source: 'p', patterns: [pattern] }, library), /no group G/)
    } finally {
        fs.rmSync(library, { recursive: true, force: true })
    }
})
