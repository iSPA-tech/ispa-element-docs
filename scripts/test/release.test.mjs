// The strict check before a release (releaseProblems): it accepts a complete, reviewed locale and fails on every way
// in which a translation can be incomplete or stale. The site is a small one in a temporary folder.
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'
import { test } from 'node:test'

import {
    checkProblems,
    collectStatus,
    manifestRel,
    releaseProblems,
    reviewBinding,
    serializeManifest,
    sha256,
} from '../i18n/lib.mjs'

const target = (slug) => path.join('es', `${slug}.md`)

/** Two translated and reviewed pages, and one page that is left out on purpose. */
function site(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-release-'))
    t.after(() => fs.rmSync(root, { recursive: true, force: true }))
    const sources = { install: 'Install', roles: 'Roles', notes: 'Notes' }
    const invalid = new Set()
    const config = {
        targetLocales: ['es'],
        pilot: ['install'],
        exclude: [{ prefix: 'notes', reason: 'not translated' }],
        release: { es: { excludedPages: ['notes'] } },
    }
    const source = (slug) =>
        slug in sources
            ? {
                  kind: 'page',
                  sourceLocale: 'en',
                  sourcePath: `${slug}.md`,
                  sourceHash: sha256(sources[slug]),
                  structureHash: 'x1',
                  sourceRevision: 'r1',
                  words: 1,
              }
            : null
    const adapter = {
        root,
        config,
        source,
        slugs: () => Object.keys(sources),
        targets: () =>
            fs.readdirSync(path.join(root, 'es')).map((name) => name.replace(/\.md$/, '')),
        targetRel: (locale, slug) => target(slug),
        excluded: (slug) =>
            config.exclude.find((item) => slug.startsWith(item.prefix))?.reason ?? null,
        validate: (locale, slug) => ({
            errors: invalid.has(slug) ? ['structure differs'] : [],
            warnings: [],
        }),
    }
    const write = (slug, text) => fs.writeFileSync(path.join(root, target(slug)), text)
    const manifestFile = path.join(root, manifestRel('es'))
    const manifest = {
        write: (change) => {
            const data = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
            change(data.entries)
            fs.writeFileSync(manifestFile, serializeManifest(data))
        },
    }
    const entry = (slug, text) => {
        const { sourceLocale, sourceHash, structureHash, sourceRevision } = source(slug)
        const accepted = {
            sourceLocale,
            sourceHash,
            structureHash,
            sourceRevision,
            targetHash: sha256(text),
            glossaryVersion: 1,
        }
        return {
            ...accepted,
            reviewStatus: 'agent-reviewed',
            review: { ...reviewBinding(accepted), evidenceHash: sha256('review') },
        }
    }

    fs.mkdirSync(path.join(root, 'es'))
    fs.mkdirSync(path.dirname(manifestFile), { recursive: true })
    fs.writeFileSync(path.join(root, 'i18n', 'es', 'glossary.json'), '{"version": 1}')
    write('install', 'Instalar')
    write('roles', 'Grupos')
    fs.writeFileSync(
        manifestFile,
        serializeManifest({
            schemaVersion: 2,
            locale: 'es',
            entries: { install: entry('install', 'Instalar'), roles: entry('roles', 'Grupos') },
        })
    )
    const status = () => collectStatus(adapter, 'es', 'all')
    return {
        root,
        sources,
        invalid,
        config,
        write,
        manifest,
        remove: (slug) => fs.rmSync(path.join(root, target(slug))),
        release: () => releaseProblems(status(), config),
        development: () => checkProblems(status()),
    }
}

test('a complete and reviewed locale passes the release check', (t) => {
    assert.deepEqual(site(t).release(), [])
})

const cases = {
    'a new page without a translation': [(s) => (s.sources.extra = 'Extra'), /^extra: MISSING/],
    'a manifest entry without its file': [
        (s) => s.remove('roles'),
        /^roles: MISSING, the manifest has an entry/,
    ],
    'a file without a manifest entry': [
        (s) => s.manifest.write((entries) => delete entries.roles),
        /^roles: REVIEW_REQUIRED/,
    ],
    'a changed source': [(s) => (s.sources.roles = 'Roles and groups'), /^roles: OUTDATED/],
    'a hand edit': [(s) => s.write('roles', 'Grupos y permisos'), /^roles: MODIFIED/],
    'a hand edit that meets a changed source': [
        (s) => {
            s.sources.roles = 'Roles and groups'
            s.write('roles', 'Grupos y permisos')
        },
        /^roles: CONFLICT/,
    ],
    'a translation that no longer passes the check': [
        (s) => s.invalid.add('roles'),
        /^roles: INVALID.*structure differs/,
    ],
    'a translation whose source is gone': [(s) => delete s.sources.roles, /^roles: ORPHANED/],
    'a new glossary version': [
        (s) => fs.writeFileSync(path.join(s.root, 'i18n', 'es', 'glossary.json'), '{"version": 2}'),
        /^(install|roles): REVIEW_REQUIRED/,
        2,
    ],
    'a page that nobody reviewed': [
        (s) =>
            s.manifest.write((entries) =>
                Object.assign(entries.roles, { reviewStatus: 'machine-translated', review: null })
            ),
        /^roles: not reviewed/,
    ],
    'a wrong structure hash': [
        (s) =>
            s.manifest.write((entries) => {
                entries.roles.structureHash = 'x2'
                entries.roles.review.structureHash = 'x2'
            }),
        /^roles: REVIEW_REQUIRED/,
    ],
    'an exclusion that the release does not name': [
        (s) => s.config.exclude.push({ prefix: 'roles', reason: 'too long' }),
        /^roles: EXCLUDED/,
        3,
    ],
    'a new page under an excluded prefix': [
        (s) => (s.sources['notes-2027'] = 'Notes'),
        /^notes-2027: EXCLUDED, and the page is not in/,
    ],
    'a named exclusion that is not excluded': [
        (s) => s.config.release.es.excludedPages.push('install'),
        /^install: listed in/,
    ],
    'a config without a release list': [
        (s) => delete s.config.release,
        /excludedPages must be a list/,
    ],
}
for (const [name, [change, pattern, count = 1]] of Object.entries(cases)) {
    test(`the release check fails on ${name}`, (t) => {
        const s = site(t)
        change(s)
        const problems = s.release()
        assert.equal(problems.length, count, problems.join('\n'))
        for (const problem of problems) assert.match(problem, pattern)
    })
}

test('an approval of another version, or without its record, stops the check', (t) => {
    const stale = site(t)
    stale.manifest.write((entries) => (entries.roles.review.targetHash = sha256('older text')))
    assert.throws(() => stale.release(), /the review approved another version/)

    const bare = site(t)
    bare.manifest.write((entries) => (entries.roles.review = null))
    assert.throws(() => bare.release(), /needs the record of the version/)
})

test('a new or changed source page does not stop the development check', (t) => {
    const s = site(t)
    s.sources.extra = 'Extra'
    s.sources.roles = 'Roles and groups'
    assert.deepEqual(s.development(), [])
    assert.equal(s.release().length, 2)
})
