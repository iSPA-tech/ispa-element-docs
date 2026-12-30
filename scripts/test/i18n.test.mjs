// Tests of the translation checks that need no page of the site: the state of a page, the manifest and path safety.
import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'
import { test } from 'node:test'

import {
    assertSlug,
    computeState,
    gitBlobId,
    multisetDiff,
    resolveInside,
    serializeManifest,
    validateManifest,
} from '../i18n/lib.mjs'

const source = { sourceHash: 's1', structureHash: 'x1' }
const entry = {
    sourceLocale: 'vi',
    sourceHash: 's1',
    sourceRevision: 'r1',
    structureHash: 'x1',
    targetHash: 't1',
    glossaryVersion: 1,
    reviewStatus: 'machine-translated',
    review: null,
}
const state = (input) =>
    computeState({
        excluded: null,
        source,
        targetHash: 't1',
        entry,
        glossaryVersion: 1,
        errors: [],
        ...input,
    }).state

test('state of a page', () => {
    assert.equal(state({}), 'CURRENT')
    assert.equal(state({ targetHash: null, entry: null }), 'MISSING')
    assert.equal(state({ targetHash: null }), 'MISSING')
    assert.equal(state({ entry: null }), 'REVIEW_REQUIRED')
    assert.equal(state({ source: { ...source, sourceHash: 's2' } }), 'OUTDATED')
    assert.equal(state({ targetHash: 't2' }), 'MODIFIED')
    assert.equal(state({ targetHash: 't2', source: { ...source, sourceHash: 's2' } }), 'CONFLICT')
    assert.equal(state({ source: { ...source, structureHash: 'x2' } }), 'REVIEW_REQUIRED')
    assert.equal(state({ glossaryVersion: 2 }), 'REVIEW_REQUIRED')
    assert.equal(state({ errors: ['broken'] }), 'INVALID')
    assert.equal(state({ source: null }), 'ORPHANED')
    assert.equal(state({ excluded: 'not translated' }), 'EXCLUDED')
})

test('a hand edit wins over every other reason, and every reason is kept', () => {
    const result = computeState({
        excluded: null,
        source: { sourceHash: 's1', structureHash: 'x2' },
        targetHash: 't2',
        entry,
        glossaryVersion: 2,
        errors: ['broken'],
    })
    assert.equal(result.state, 'MODIFIED')
    assert.equal(result.reasons.length, 4)
})

test('the manifest is written with sorted keys and accepts only its own fields', () => {
    const manifest = {
        schemaVersion: 2,
        locale: 'es',
        entries: { 'docs/b': entry, 'docs/a': entry },
    }
    const text = serializeManifest(manifest)
    assert.ok(text.indexOf('"docs/a"') < text.indexOf('"docs/b"'))
    assert.equal(text, serializeManifest(JSON.parse(text)))
    assert.deepEqual(validateManifest(manifest, 'es'), [])
    assert.equal(
        validateManifest(
            { ...manifest, entries: { 'docs/a': { ...entry, acceptedAt: 'today' } } },
            'es'
        ).length,
        1
    )
    assert.equal(validateManifest({ ...manifest, entries: { '../a': entry } }, 'es').length, 1)
    assert.equal(validateManifest(manifest, 'fr').length, 1)
    // A review status counts only with the record of the version it approved, and only for that version.
    const record = {
        evidenceHash: 'e'.repeat(64),
        glossaryVersion: 1,
        sourceHash: 's1',
        structureHash: 'x1',
        targetHash: 't1',
    }
    const reviewed = (change) =>
        validateManifest(
            {
                ...manifest,
                entries: {
                    'docs/a': {
                        ...entry,
                        reviewStatus: 'agent-reviewed',
                        review: record,
                        ...change,
                    },
                },
            },
            'es'
        )
    assert.deepEqual(reviewed({}), [])
    assert.equal(reviewed({ review: null }).length, 1)
    assert.equal(reviewed({ targetHash: 't2' }).length, 1)
    assert.equal(reviewed({ sourceHash: 's2' }).length, 1)
    assert.equal(reviewed({ structureHash: 'x2' }).length, 1)
    assert.equal(reviewed({ glossaryVersion: 2 }).length, 1)
    assert.equal(reviewed({ review: { ...record, reviewedAt: 'today' } }).length, 1)
    assert.equal(reviewed({ reviewStatus: 'machine-translated' }).length, 1)
})

test('slugs and paths cannot leave the folder of the translations', () => {
    for (const slug of [
        'index',
        'docs/users/roles',
        'components/date-picker',
        'docs/release-notes/2026-11.02',
    ])
        assert.equal(assertSlug(slug), slug)
    for (const slug of ['', '..', '../a', 'a/../b', '/a', 'a/', 'a//b', 'A', 'a b', '.env', 'a\\b'])
        assert.throws(() => assertSlug(slug), /Slug not accepted/)

    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'i18n-lib-')))
    try {
        fs.mkdirSync(path.join(root, 'content/es'), { recursive: true })
        fs.mkdirSync(path.join(root, 'elsewhere'))
        assert.equal(
            resolveInside(root, 'content/es', 'docs/page.md'),
            path.join(root, 'content/es/docs/page.md')
        )
        assert.throws(() => resolveInside(root, 'content/es', '../en/page.md'), /leaves/)
        fs.symlinkSync(path.join(root, 'elsewhere'), path.join(root, 'content/es/linked'))
        assert.throws(
            () => resolveInside(root, 'content/es', 'linked/page.md'),
            /passes through a link/
        )
        fs.writeFileSync(path.join(root, 'elsewhere/real.md'), 'x')
        fs.symlinkSync(path.join(root, 'elsewhere/real.md'), path.join(root, 'content/es/page.md'))
        assert.throws(() => resolveInside(root, 'content/es', 'page.md'), /is a link/)
    } finally {
        fs.rmSync(root, { recursive: true, force: true })
    }
})

test('helpers', () => {
    assert.deepEqual(multisetDiff(['a', 'a', 'b'], ['a', 'c']), {
        missing: ['a', 'b'],
        extra: ['c'],
    })
    // The id Git gives an empty file.
    assert.equal(gitBlobId(Buffer.from('')), 'e69de29bb2d1d6434b8b29ae775ad8c2e48c5391')
})
