/* global process */
// The temporary corrections of released contract text (src/lib/content/corrections.mjs). When a new release of the
// library is synced and its contract changed, the first test fails with what to do.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import * as fs from 'node:fs'
import * as path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { loadContracts } from '../../src/lib/content/contracts.mjs'
import { correct, corrections } from '../../src/lib/content/corrections.mjs'
import { getPage } from '../../src/lib/content/pages.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
process.env.ELEMENT_CONTRACTS_SOURCE = 'snapshot'

const file = path.join(root, 'src/generated/contracts/embed.md')
const raw = fs.readFileSync(file, 'utf8')
const embed = () => loadContracts().find((c) => c.id === 'embed')
const released = {
    id: 'embed',
    data: embed().data,
    body: raw.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '').trim(),
}
const wrong = [
    /nothing of a third party/,
    /only thing that talks to a third party/,
    /nothing of the new address/,
]

test('every correction is bound to the contract of the committed snapshot', () => {
    for (const [id, item] of Object.entries(corrections)) {
        const contract = fs.readFileSync(path.join(root, `src/generated/contracts/${id}.md`))
        assert.equal(
            createHash('sha256').update(contract).digest('hex'),
            item.contract,
            `"${id}" changed: read the head of corrections.mjs`
        )
    }
})

test('the released contract still has the wrong text, and is not changed by the correction', () => {
    assert.match(raw, wrong[0])
    assert.match(raw, wrong[1])
    assert.match(embed().data.summary, wrong[0])
    assert.equal(embed().data.api.props.youtubePoster.default, false)
})

test('the English page, its description and the index say what Blade loads before a press', () => {
    const { markdown, frontmatter } = getPage('en', ['components', 'embed'])
    const index = getPage('en', ['components']).markdown
    for (const text of wrong) {
        assert.doesNotMatch(markdown, text)
        assert.doesNotMatch(index, text)
    }
    assert.equal(frontmatter.description, corrections.embed.summary.to)
    assert.ok(index.includes(corrections.embed.summary.to))
    assert.match(markdown, /the picture of a YouTube video, which Blade shows by default/)
    // The rest of the page explains the platforms and the way out: it comes from the contract unchanged.
    for (const text of [
        ':youtube-poster="false"',
        'ispa-element.embed.youtube_poster',
        'In Vue the picture is off',
    ])
        assert.ok(markdown.includes(text), text)
})

test('the Vietnamese and Spanish pages name the default of Blade in the summary and in the table', () => {
    for (const [locale, text] of [
        ['vi', /Blade cũng tải sẵn ảnh của video YouTube từ Google/],
        ['es', /en Blade también la imagen de un video de YouTube, desde Google/],
    ]) {
        const { markdown, frontmatter } = getPage(locale, ['components', 'embed'])
        assert.match(frontmatter.description, text)
        assert.ok(
            markdown.includes('| `youtubePoster` | `boolean` | `false` (Blade: `true`) |'),
            locale
        )
        assert.ok(markdown.includes('ispa-element.embed.youtube_poster'), locale)
    }
})

test('a changed contract stops the build, and so does a correction that no longer fits', () => {
    assert.throws(() => correct(released, raw + '\n'), /changed since its correction was written/)
    const contract = corrections.embed.contract
    const list = (body) => ({ embed: { ...corrections.embed, contract, body } })
    assert.throws(
        () => correct(released, raw, list([{ from: 'not in the text', to: '' }])),
        /not exactly once/
    )
    // Applied twice: the first pass has removed the text.
    const once = correct(released, raw)
    assert.throws(() => correct({ ...released, body: once.body }, raw), /not exactly once/)
})

test('no other component is touched', () => {
    assert.deepEqual(Object.keys(corrections), ['embed'])
    for (const c of loadContracts().filter((c) => c.id !== 'embed')) {
        const text = fs.readFileSync(path.join(root, `src/generated/contracts/${c.id}.md`), 'utf8')
        assert.equal(c.summary, c.data.summary, c.id)
        assert.equal(c.body, text.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '').trim(), c.id)
        assert.deepEqual([c.defaults, c.note], [{}, null], c.id)
    }
})

test('the files for AI agents: corrected text for readers, the released contract as it is with a note beside it', () => {
    // Made again here, because public/ is not committed.
    execFileSync('node', ['scripts/build-ai.mjs'], { cwd: root })
    const read = (name) => fs.readFileSync(path.join(root, 'public', name), 'utf8')
    for (const name of [
        'llms.txt',
        'llms-full.txt',
        'en/components.md',
        'en/components/embed.md',
        'api/components.json',
    ]) {
        assert.ok(read(name).includes(corrections.embed.summary.to), name)
        for (const text of wrong) assert.doesNotMatch(read(name), text, name)
    }
    const json = JSON.parse(read('api/components/embed.json'))
    assert.equal(json.summary, corrections.embed.summary.to)
    assert.deepEqual(json.contract, JSON.parse(JSON.stringify(embed().data)))
    for (const name of ['embed.json', 'embed/blade.json', 'embed/vue.json']) {
        assert.equal(
            JSON.parse(read(`api/components/${name}`)).documentation_correction,
            corrections.embed.note,
            name
        )
    }
    assert.ok(!('documentation_correction' in JSON.parse(read('api/components/button.json'))))
})
