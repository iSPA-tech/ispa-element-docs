// Shared logic of the documentation translation checks. This file is the same in ispa-cms-docs and
// ispa-element-docs; the site-specific part lives in adapter.mjs next to it. Node built-ins only: the Markdoc parser,
// the YAML reader and the slug function of the site are handed in by the adapter.
import { createHash } from 'node:crypto'
import * as fs from 'node:fs'
import * as path from 'node:path'

export const SCHEMA_VERSION = 2
export const STATES = [
    'MISSING',
    'CURRENT',
    'OUTDATED',
    'MODIFIED',
    'CONFLICT',
    'REVIEW_REQUIRED',
    'ORPHANED',
    'INVALID',
    'EXCLUDED',
]
export const REVIEW_STATUSES = ['machine-translated', 'agent-reviewed', 'human-reviewed']
export const SLUG_PATTERN = /^[a-z0-9]+(?:[._-][a-z0-9]+)*(?:\/[a-z0-9]+(?:[._-][a-z0-9]+)*)*$/
export const LOCALE_PATTERN = /^[a-z]{2}(?:-[A-Z]{2})?$/

// ---------------------------------------------------------------------------------------------------------------------
// Hashes and deterministic data

/** Line endings and a byte order mark never count as a change. */
export function normalize(text) {
    return text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
}

export function sha256(text) {
    return createHash('sha256').update(text, 'utf8').digest('hex')
}

/** The id Git gives the same bytes, so a revision can be named without calling Git. */
export function gitBlobId(buffer) {
    return createHash('sha1').update(`blob ${buffer.length}\0`).update(buffer).digest('hex')
}

function sortDeep(value) {
    if (Array.isArray(value)) return value.map(sortDeep)
    if (value && typeof value === 'object') {
        return Object.fromEntries(
            Object.keys(value)
                .sort()
                .map((key) => [key, sortDeep(value[key])])
        )
    }
    return value
}

export function stableStringify(value, space) {
    return JSON.stringify(sortDeep(value), null, space)
}

export function hashData(value) {
    return sha256(stableStringify(value))
}

// ---------------------------------------------------------------------------------------------------------------------
// Paths

export function assertSlug(slug) {
    if (typeof slug !== 'string' || !SLUG_PATTERN.test(slug))
        throw new Error(`Slug not accepted: ${JSON.stringify(slug)}`)
    return slug
}

export function assertLocale(locale, config) {
    if (typeof locale !== 'string' || !LOCALE_PATTERN.test(locale))
        throw new Error(`Locale not accepted: ${JSON.stringify(locale)}`)
    if (!config.targetLocales.includes(locale)) {
        throw new Error(
            `Locale "${locale}" is not a target of this site (${config.targetLocales.join(', ')})`
        )
    }
    return locale
}

const inside = (child, parent) => child === parent || child.startsWith(parent + path.sep)

/**
 * The absolute path of `rel` under `base` (both relative to the root), or an error when the path leaves the base,
 * passes through a link that leaves it, or is a link itself.
 */
export function resolveInside(root, base, rel) {
    const rootReal = fs.realpathSync(root)
    const baseAbs = path.resolve(rootReal, base)
    const abs = path.resolve(baseAbs, rel)
    if (!inside(baseAbs, rootReal) || !inside(abs, baseAbs) || abs === baseAbs)
        throw new Error(`Path leaves ${base}: ${rel}`)

    const stat = fs.lstatSync(abs, { throwIfNoEntry: false })
    if (stat?.isSymbolicLink()) throw new Error(`Path is a link: ${rel}`)
    if (stat && !stat.isFile()) throw new Error(`Path is not a file: ${rel}`)

    let probe = path.dirname(abs)
    while (!fs.lstatSync(probe, { throwIfNoEntry: false })) probe = path.dirname(probe)
    const probeReal = fs.realpathSync(probe)
    const expected = path.join(rootReal, path.relative(rootReal, probe))
    if (probeReal !== expected) throw new Error(`Path passes through a link: ${rel}`)
    return abs
}

// ---------------------------------------------------------------------------------------------------------------------
// Manifest and glossary

export function manifestRel(locale) {
    return path.join('i18n', locale, 'manifest.json')
}

export function emptyManifest(locale) {
    return { schemaVersion: SCHEMA_VERSION, locale, entries: {} }
}

const ENTRY_KEYS = [
    'glossaryVersion',
    'review',
    'reviewStatus',
    'sourceHash',
    'sourceLocale',
    'sourceRevision',
    'structureHash',
    'targetHash',
]
const REVIEW_KEYS = ['evidenceHash', 'glossaryVersion', 'sourceHash', 'structureHash', 'targetHash']
const UNREVIEWED = REVIEW_STATUSES[0]

/** The version of a page that a review approval is tied to: what was read, against what, with which glossary. */
export function reviewBinding(entry) {
    return {
        glossaryVersion: entry.glossaryVersion,
        sourceHash: entry.sourceHash,
        structureHash: entry.structureHash,
        targetHash: entry.targetHash,
    }
}

/**
 * The line a reviewer copies into the written review. It names the exact version that was read; `review` accepts
 * the file as evidence only while this line still describes the page.
 */
export function reviewTicket(locale, slug, binding) {
    return `docs-i18n-review ${locale} ${slug} source=${binding.sourceHash} structure=${binding.structureHash} target=${binding.targetHash} glossary=${binding.glossaryVersion}`
}

/** A review status above machine-translated counts only with a record of the version it approved, and only for that version. */
function reviewErrors(entry) {
    if (entry.reviewStatus === UNREVIEWED)
        return entry.review === null
            ? []
            : ['"review" must be null while the page is machine-translated']
    const review = entry.review
    if (!review || typeof review !== 'object' || Array.isArray(review))
        return [`"${entry.reviewStatus}" needs the record of the version that was reviewed`]
    if (Object.keys(review).sort().join() !== REVIEW_KEYS.join())
        return [`"review" keys must be ${REVIEW_KEYS.join(', ')}`]
    if (!/^[0-9a-f]{64}$/.test(review.evidenceHash)) return ['"review.evidenceHash" is not a hash']
    const binding = reviewBinding(entry)
    const moved = Object.keys(binding).filter((key) => review[key] !== binding[key])
    return moved.length
        ? [
              `the review approved another version (${moved.join(', ')} differ): it is no evidence for this one`,
          ]
        : []
}

export function validateManifest(manifest, locale) {
    const errors = []
    if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest))
        return ['manifest is not an object']
    if (manifest.schemaVersion !== SCHEMA_VERSION)
        errors.push(`schemaVersion must be ${SCHEMA_VERSION}`)
    if (manifest.locale !== locale) errors.push(`locale must be "${locale}"`)
    if (
        !manifest.entries ||
        typeof manifest.entries !== 'object' ||
        Array.isArray(manifest.entries)
    ) {
        errors.push('entries must be an object')
        return errors
    }
    for (const [slug, entry] of Object.entries(manifest.entries)) {
        if (!SLUG_PATTERN.test(slug)) errors.push(`entry "${slug}": slug not accepted`)
        const keys = Object.keys(entry ?? {}).sort()
        if (keys.join() !== ENTRY_KEYS.join())
            errors.push(`entry "${slug}": keys must be ${ENTRY_KEYS.join(', ')}`)
        else if (!REVIEW_STATUSES.includes(entry.reviewStatus))
            errors.push(`entry "${slug}": reviewStatus not accepted`)
        else for (const error of reviewErrors(entry)) errors.push(`entry "${slug}": ${error}`)
    }
    return errors
}

export function readManifest(root, locale) {
    const file = path.join(root, manifestRel(locale))
    if (!fs.existsSync(file)) return emptyManifest(locale)
    let manifest
    try {
        manifest = JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch (error) {
        throw new Error(`${manifestRel(locale)} is not JSON: ${error.message}`)
    }
    // Schema 1 kept a review status that was tied to no version. Such an approval proves nothing about the text that
    // is in the repository now, so it is read as machine-translated; the next write stores schema 2.
    if (
        manifest &&
        manifest.schemaVersion === 1 &&
        manifest.entries &&
        typeof manifest.entries === 'object'
    ) {
        manifest = {
            ...manifest,
            schemaVersion: SCHEMA_VERSION,
            entries: Object.fromEntries(
                Object.entries(manifest.entries).map(([slug, entry]) => [
                    slug,
                    { ...entry, reviewStatus: UNREVIEWED, review: null },
                ])
            ),
        }
    }
    const errors = validateManifest(manifest, locale)
    if (errors.length) throw new Error(`${manifestRel(locale)}: ${errors.join('; ')}`)
    return manifest
}

export function serializeManifest(manifest) {
    return stableStringify(manifest, 2) + '\n'
}

export function readGlossary(root, locale) {
    const file = path.join(root, 'i18n', locale, 'glossary.json')
    if (!fs.existsSync(file))
        return { version: 0, terms: [], doNotTranslate: [], forbidden: [], labels: [] }
    const glossary = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (!Number.isInteger(glossary.version))
        throw new Error(`i18n/${locale}/glossary.json: version must be a whole number`)
    return { terms: [], doNotTranslate: [], forbidden: [], labels: [], ...glossary }
}

// ---------------------------------------------------------------------------------------------------------------------
// State of one page

/**
 * @param {object} input
 * @param {string|null} input.excluded reason, when the page is not translated at all
 * @param {{sourceHash:string, structureHash:string}|null} input.source
 * @param {string|null} input.targetHash hash of the file that exists, or null
 * @param {object|null} input.entry manifest entry, or null
 * @param {number} input.glossaryVersion
 * @param {string[]} input.errors validation errors of the existing target
 * @returns {{ state: string, reasons: string[] }} every reason is kept; the state is the one that protects hand edits best
 */
export function computeState({
    excluded,
    source,
    targetHash,
    entry,
    glossaryVersion,
    errors = [],
}) {
    const reasons = []
    if (!source) {
        if (entry) reasons.push('the manifest has an entry and the source page is gone')
        if (targetHash) reasons.push('a translated file exists and the source page is gone')
        return { state: 'ORPHANED', reasons }
    }
    if (excluded) {
        if (targetHash) reasons.push('a translated file exists for an excluded page')
        return { state: 'EXCLUDED', reasons: [excluded, ...reasons] }
    }
    if (!targetHash) {
        return {
            state: 'MISSING',
            reasons: [
                entry
                    ? 'the manifest has an entry and the translated file is gone'
                    : 'not translated yet',
            ],
        }
    }
    if (!entry) {
        if (errors.length) reasons.push(`${errors.length} validation error(s)`)
        return {
            state: 'REVIEW_REQUIRED',
            reasons: [
                'a translated file exists without a manifest entry: review it before it is accepted',
                ...reasons,
            ],
        }
    }

    const sourceChanged = entry.sourceHash !== source.sourceHash
    const targetChanged = entry.targetHash !== targetHash
    const structureChanged = entry.structureHash !== source.structureHash
    const glossaryChanged = entry.glossaryVersion !== glossaryVersion

    if (sourceChanged) reasons.push('the source text changed after the translation')
    if (targetChanged) reasons.push('the translated file was edited outside the tool')
    if (structureChanged) reasons.push('the structure of the source changed')
    if (glossaryChanged)
        reasons.push(
            `the glossary is at version ${glossaryVersion}, the translation used ${entry.glossaryVersion}`
        )
    if (errors.length) reasons.push(`${errors.length} validation error(s)`)

    let state = 'CURRENT'
    if (sourceChanged && targetChanged) state = 'CONFLICT'
    else if (targetChanged) state = 'MODIFIED'
    else if (sourceChanged) state = 'OUTDATED'
    else if (errors.length) state = 'INVALID'
    else if (structureChanged || glossaryChanged) state = 'REVIEW_REQUIRED'
    return { state, reasons }
}

/**
 * State of every page of one locale.
 * @param adapter see adapter.mjs
 * @param {'pilot'|'all'} scope  orphans are always listed: they are never removed by the tool
 */
export function collectStatus(adapter, locale, scope = 'all') {
    assertLocale(locale, adapter.config)
    const manifest = readManifest(adapter.root, locale)
    const glossary = readGlossary(adapter.root, locale)
    const pilot = new Set(adapter.config.pilot ?? [])
    const sourceSlugs = new Set(adapter.slugs())
    const targetSlugs = new Set(adapter.targets(locale))
    const all = new Set([
        ...sourceSlugs,
        ...targetSlugs,
        ...Object.keys(manifest.entries),
        ...pilot,
    ])
    const rows = []

    for (const slug of [...all].sort()) {
        const source = sourceSlugs.has(slug) ? adapter.source(slug) : null
        if (scope === 'pilot' && source && !pilot.has(slug)) continue
        const entry = manifest.entries[slug] ?? null
        const targetRel = adapter.targetRel(locale, slug)
        const targetFile = path.join(adapter.root, targetRel)
        const targetText = fs.existsSync(targetFile)
            ? normalize(fs.readFileSync(targetFile, 'utf8'))
            : null
        const targetHash = targetText === null ? null : sha256(targetText)
        const excluded = source ? adapter.excluded(slug) : null
        const validation =
            source && !excluded && targetText !== null
                ? adapter.validate(locale, slug, targetText)
                : { errors: [], warnings: [] }
        const { state, reasons } = computeState({
            excluded,
            source,
            targetHash,
            entry,
            glossaryVersion: glossary.version,
            errors: validation.errors,
        })
        if (entry && entry.reviewStatus !== UNREVIEWED && state !== 'CURRENT') {
            reasons.push(
                `the "${entry.reviewStatus}" approval covered the version before this change`
            )
        }
        rows.push({
            slug,
            pilot: pilot.has(slug),
            kind: source?.kind ?? null,
            state,
            reasons,
            sourceLocale: source?.sourceLocale ?? entry?.sourceLocale ?? null,
            sourcePath: source?.sourcePath ?? null,
            targetPath: targetRel,
            sourceHash: source?.sourceHash ?? null,
            structureHash: source?.structureHash ?? null,
            sourceRevision: source?.sourceRevision ?? null,
            targetHash,
            entry,
            words: source?.words ?? 0,
            // An approval belongs to the version it read. While the page is in any other state it does not count.
            reviewStatus: entry ? (state === 'CURRENT' ? entry.reviewStatus : UNREVIEWED) : null,
            errors: validation.errors,
            warnings: validation.warnings,
        })
    }
    return { locale, glossaryVersion: glossary.version, rows }
}

/**
 * What the repository check fails on: a pilot page without a translation, a translated file with a wrong structure,
 * and a hand edit that meets a changed source. Pages outside the pilot that are not translated only count as coverage.
 */
export function checkProblems(status) {
    const problems = []
    for (const row of status.rows) {
        if (row.state === 'MISSING' && row.pilot)
            problems.push(`${row.slug}: MISSING, and the page is in the pilot list`)
        if (row.state !== 'ORPHANED' && row.state !== 'EXCLUDED') {
            for (const error of row.errors) problems.push(`${row.slug}: ${error}`)
        }
        if (row.state === 'CONFLICT')
            problems.push(`${row.slug}: CONFLICT, ${row.reasons.join('; ')}`)
    }
    return problems
}

/**
 * What a release of a locale fails on. Development may be partial; a release may not: every page is CURRENT with a
 * review that approved this version, or it is one of the pages that `release.<locale>.excludedPages` of
 * i18n/config.json names. The list names pages, not prefixes, so a new page never leaves the release unseen.
 * @param status the result of collectStatus with the scope "all"
 * @returns {string[]} one line per problem
 */
export function releaseProblems(status, config) {
    const problems = []
    const accepted = config.release?.[status.locale]?.excludedPages
    if (!Array.isArray(accepted))
        return [`i18n/config.json: release.${status.locale}.excludedPages must be a list of pages`]
    if (!status.rows.length) problems.push('the site has no page')
    const excluded = new Set()

    for (const row of status.rows) {
        if (row.state === 'EXCLUDED') {
            excluded.add(row.slug)
            if (!accepted.includes(row.slug))
                problems.push(
                    `${row.slug}: EXCLUDED, and the page is not in release.${status.locale}.excludedPages`
                )
            if (row.targetHash) problems.push(`${row.slug}: EXCLUDED, and a translated file exists`)
            if (row.entry) problems.push(`${row.slug}: EXCLUDED, and the manifest has an entry`)
            continue
        }
        if (row.state !== 'CURRENT') {
            const details = [...row.reasons, ...row.errors]
            problems.push(
                `${row.slug}: ${row.state}${details.length ? `, ${details.join('; ')}` : ''}`
            )
            continue
        }
        if (row.entry.sourceLocale !== row.sourceLocale)
            problems.push(`${row.slug}: the manifest names another source language`)
        if (row.reviewStatus === UNREVIEWED) problems.push(`${row.slug}: not reviewed`)
    }
    for (const slug of accepted) {
        if (!excluded.has(slug))
            problems.push(
                `${slug}: listed in release.${status.locale}.excludedPages, and not excluded`
            )
    }
    return problems
}

export function coverage(status) {
    const counted = status.rows.filter(
        (row) => row.state !== 'EXCLUDED' && row.state !== 'ORPHANED'
    )
    const translated = counted.filter((row) => row.targetHash)
    const by = {}
    for (const row of status.rows) by[row.state] = (by[row.state] ?? 0) + 1
    return { pages: counted.length, translated: translated.length, byState: by }
}

// ---------------------------------------------------------------------------------------------------------------------
// Reading Markdoc documents

const NUMBER = /\d+(?:[.,:/-]\d+)*/g
const VIETNAMESE = /[ăâđêôơưĂÂĐÊÔƠƯ\u1EA0-\u1EF9]/

function multiset(values) {
    const map = new Map()
    for (const value of values) map.set(value, (map.get(value) ?? 0) + 1)
    return map
}

/** What `b` lacks from `a`, and what it has in addition, as lists with repeats. */
export function multisetDiff(a, b) {
    const left = multiset(a)
    const right = multiset(b)
    const missing = []
    const extra = []
    for (const [value, count] of left)
        for (let i = right.get(value) ?? 0; i < count; i++) missing.push(value)
    for (const [value, count] of right)
        for (let i = left.get(value) ?? 0; i < count; i++) extra.push(value)
    return { missing, extra }
}

const show = (values, limit = 6) =>
    values
        .slice(0, limit)
        .map((value) => JSON.stringify(value))
        .join(' ') + (values.length > limit ? ` ... (${values.length})` : '')

export function splitFrontmatter(raw) {
    const match = normalize(raw).match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*\n?([\s\S]*)$/)
    return match
        ? { frontmatter: match[1], body: match[2] }
        : { frontmatter: null, body: normalize(raw) }
}

function flatten(value, prefix, out) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        for (const key of Object.keys(value))
            flatten(value[key], prefix ? `${prefix}.${key}` : key, out)
    } else if (Array.isArray(value)) {
        out.set(`${prefix}.length`, value.length)
        value.forEach((item, index) => flatten(item, `${prefix}.${index}`, out))
    } else {
        out.set(prefix, value)
    }
    return out
}

export function countWords(text) {
    return (text.match(/[\p{L}\p{N}]+/gu) ?? []).length
}

/**
 * @param deps.Markdoc the Markdoc of the site
 * @param deps.yaml js-yaml
 * @param deps.slugifyWithCounter from @sindresorhus/slugify, the function the site builds heading ids with
 * @param tags { [name]: { translate: string[], control: string[], selfClosing?: boolean } }
 */
export function createToolkit({ Markdoc, yaml, slugifyWithCounter }, tags = {}) {
    const schema = {
        tags: Object.fromEntries(
            Object.entries(tags).map(([name, tag]) => [
                name,
                {
                    selfClosing: tag.selfClosing ?? false,
                    attributes: Object.fromEntries(
                        [...(tag.translate ?? []), ...(tag.control ?? [])].map((key) => [key, {}])
                    ),
                },
            ])
        ),
    }

    /** Structure, protected pieces and prose of one document. */
    function analyze(raw) {
        const { frontmatter, body } = splitFrontmatter(raw)
        let data = null
        let frontmatterError = null
        if (frontmatter !== null) {
            try {
                data = yaml.load(frontmatter) ?? {}
            } catch (error) {
                frontmatterError = error.message.split('\n')[0]
            }
        }

        const ast = Markdoc.parse(body)
        const out = {
            data,
            frontmatterError,
            blocks: [],
            code: [],
            hrefs: [],
            fragments: [],
            images: [],
            prose: [],
            paragraphs: [],
            headings: [],
            attributes: [],
            syntax: [],
        }

        for (const error of Markdoc.validate(ast, schema)) {
            const level = error.error?.level
            if (level === 'error' || level === 'critical') {
                out.syntax.push({
                    line: (error.lines?.[0] ?? 0) + 1,
                    message: `${error.error.id}: ${error.error.message}`,
                })
            }
        }

        const plain = (node) => {
            if (node.type === 'text') return node.attributes.content
            if (node.type === 'code') return '`' + node.attributes.content + '`'
            if (node.type === 'softbreak' || node.type === 'hardbreak') return ' '
            return (node.children ?? []).map(plain).join('')
        }
        const slugify = slugifyWithCounter()

        const walk = (node) => {
            switch (node.type) {
                case 'heading': {
                    // The site builds the id from the plain text pieces of the heading, joined by a space.
                    const pieces = []
                    const collect = (child) => {
                        if (child.type === 'text') pieces.push(child.attributes.content)
                        else if (child.type === 'inline') child.children.forEach(collect)
                    }
                    node.children.forEach(collect)
                    out.blocks.push(`h${node.attributes.level}`)
                    out.headings.push({
                        level: node.attributes.level,
                        text: plain(node),
                        id: node.attributes.id ?? slugify(pieces.join(' ')),
                    })
                    break
                }
                case 'fence':
                    out.blocks.push(
                        `fence:${node.attributes.language ?? ''}:${sha256(node.attributes.content ?? '').slice(0, 16)}`
                    )
                    return
                case 'paragraph':
                    out.blocks.push('p')
                    out.paragraphs.push(plain(node))
                    break
                case 'list':
                    out.blocks.push(
                        `${node.attributes.ordered ? 'ol' : 'ul'}:${node.children.length}`
                    )
                    break
                case 'table': {
                    const rows = []
                    const find = (child) =>
                        child.type === 'tr'
                            ? rows.push(child.children.length)
                            : (child.children ?? []).forEach(find)
                    find(node)
                    out.blocks.push(`table:${rows.length}x${rows[0] ?? 0}`)
                    break
                }
                case 'hr':
                case 'blockquote':
                    out.blocks.push(node.type)
                    break
                case 'tag': {
                    const conf = tags[node.tag] ?? { translate: [], control: [] }
                    const control = {}
                    for (const [key, value] of Object.entries(node.attributes ?? {})) {
                        if ((conf.translate ?? []).includes(key)) {
                            out.attributes.push({ tag: node.tag, key, value })
                            if (typeof value === 'string') out.prose.push(value)
                        } else {
                            control[key] = value
                        }
                    }
                    const translated = Object.keys(node.attributes ?? {})
                        .filter((key) => (conf.translate ?? []).includes(key))
                        .sort()
                    out.blocks.push(
                        `tag:${node.tag}:${stableStringify(control)}:${translated.join(',')}`
                    )
                    break
                }
                case 'code':
                    out.code.push(node.attributes.content)
                    return
                case 'link': {
                    const href = String(node.attributes.href ?? '')
                    const [target, fragment] = href.split('#')
                    out.hrefs.push(target === '' ? '#' : target)
                    if (fragment !== undefined) out.fragments.push({ target, fragment })
                    break
                }
                case 'image':
                    out.images.push(String(node.attributes.src ?? ''))
                    if (node.attributes.alt) out.prose.push(node.attributes.alt)
                    break
                case 'text':
                    out.prose.push(node.attributes.content)
                    return
            }
            for (const child of node.children ?? []) walk(child)
        }
        walk(ast)

        out.numbers = out.prose.flatMap((text) => text.match(NUMBER) ?? [])
        out.words =
            countWords(out.prose.join(' ')) +
            (data
                ? countWords(
                      [...flatten(data, '', new Map()).values()]
                          .filter((v) => typeof v === 'string')
                          .join(' ')
                  )
                : 0)
        out.structureHash = hashData({
            blocks: out.blocks,
            frontmatter: data ? [...flatten(data, '', new Map()).keys()].sort() : null,
        })
        return out
    }

    /**
     * Compares a translation with its source.
     * @param options.identicalFrontmatter front-matter paths whose value must stay the same
     * @param options.glossary the glossary of the locale
     * @param options.sourceIsVietnamese true when the source is Vietnamese (letters left over are then reported)
     */
    function compare(source, target, options = {}) {
        const errors = []
        const warnings = []

        // A message the source page gives too (a tag this check does not know) is not held against the translation.
        const known = source.syntax.map((item) => item.message)
        for (const item of target.syntax) {
            if (known.includes(item.message)) known.splice(known.indexOf(item.message), 1)
            else errors.push(`Markdoc, line ${item.line}: ${item.message}`)
        }
        if (target.frontmatterError)
            errors.push(`front matter is not YAML: ${target.frontmatterError}`)

        // Front matter: same keys, same shape, text present.
        if ((source.data === null) !== (target.data === null)) {
            errors.push(source.data === null ? 'front matter added' : 'front matter missing')
        } else if (source.data && target.data) {
            const a = flatten(source.data, '', new Map())
            const b = flatten(target.data, '', new Map())
            const lost = [...a.keys()].filter((key) => !b.has(key))
            const added = [...b.keys()].filter((key) => !a.has(key))
            if (lost.length) errors.push(`front matter keys missing: ${show(lost)}`)
            if (added.length) errors.push(`front matter keys added: ${show(added)}`)
            for (const [key, value] of a) {
                if (!b.has(key)) continue
                const other = b.get(key)
                const fixed = (options.identicalFrontmatter ?? []).includes(key)
                if (typeof value !== 'string' || fixed) {
                    if (value !== other)
                        errors.push(`front matter "${key}" must stay ${JSON.stringify(value)}`)
                } else if (
                    typeof other !== 'string' ||
                    (value.trim() !== '' && other.trim() === '')
                ) {
                    errors.push(`front matter "${key}" must be text`)
                }
            }
        }

        // Structure, block by block.
        const length = Math.max(source.blocks.length, target.blocks.length)
        for (let index = 0; index < length; index++) {
            if (source.blocks[index] !== target.blocks[index]) {
                const label = (block) =>
                    block === undefined
                        ? 'nothing'
                        : block.startsWith('fence:')
                          ? `a code block (${block.split(':')[1] || 'no language'})`
                          : block
                errors.push(
                    `structure differs at block ${index + 1} of ${source.blocks.length}: the source has ${label(source.blocks[index])}, the translation has ${label(target.blocks[index])}` +
                        (source.blocks[index]?.startsWith('fence:') &&
                        target.blocks[index]?.startsWith('fence:')
                            ? ' (the code must stay byte for byte)'
                            : '')
                )
                break
            }
        }

        const pieces = [
            ['inline code', source.code, target.code],
            ['link address', source.hrefs, target.hrefs],
            ['image address', source.images, target.images],
        ]
        for (const [name, a, b] of pieces) {
            const { missing, extra } = multisetDiff(a, b)
            // A label of the admin written as code may be given in the verified form of the glossary.
            if (name === 'inline code') {
                for (const label of options.glossary?.labels ?? []) {
                    while (missing.includes(label.vi) && extra.includes(label.en)) {
                        missing.splice(missing.indexOf(label.vi), 1)
                        extra.splice(extra.indexOf(label.en), 1)
                    }
                }
            }
            if (missing.length) errors.push(`${name} missing or changed: ${show(missing)}`)
            if (extra.length) errors.push(`${name} added or changed: ${show(extra)}`)
        }

        for (const attribute of target.attributes) {
            if (typeof attribute.value !== 'string' || attribute.value.trim() === '')
                errors.push(`attribute "${attribute.key}" of ${attribute.tag} must be text`)
        }

        // Numbers: a version, a date or a time must stay; a plain count may be written in words.
        const numbers = multisetDiff(source.numbers, target.numbers)
        const strict = (value) => /\D/.test(value) || value.length >= 4
        const lostStrict = numbers.missing.filter(strict)
        const addedStrict = numbers.extra.filter(strict)
        if (lostStrict.length)
            errors.push(`number, version or date missing or changed: ${show(lostStrict)}`)
        if (addedStrict.length)
            errors.push(`number, version or date added or changed: ${show(addedStrict)}`)
        const loose = [...numbers.missing, ...numbers.extra].filter((value) => !strict(value))
        if (loose.length) warnings.push(`counts differ, check them by reading: ${show(loose)}`)

        // Text copied without translation.
        const sourceParagraphs = new Set(
            source.paragraphs.filter((text) => countWords(text.replace(/`[^`]*`/g, '')) >= 6)
        )
        const copied = target.paragraphs.filter((text) => sourceParagraphs.has(text))
        if (copied.length)
            errors.push(
                `${copied.length} paragraph(s) left untranslated, the first: ${JSON.stringify(copied[0].slice(0, 80))}`
            )

        const glossary = options.glossary
        if (glossary) {
            const sourceText = source.prose.join('\n')
            const targetText = target.prose.join('\n')
            const count = (text, term) => text.split(term).length - 1
            for (const term of glossary.doNotTranslate ?? []) {
                if (count(targetText, term) < count(sourceText, term))
                    errors.push(
                        `name that must stay as it is occurs less often than in the source: ${JSON.stringify(term)}`
                    )
            }
            for (const item of glossary.forbidden ?? []) {
                const pattern = new RegExp(
                    `(?<![\\p{L}\\p{N}])${item.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`,
                    'iu'
                )
                if (pattern.test(targetText))
                    errors.push(
                        `word not allowed by the glossary: ${JSON.stringify(item.term)}${item.reason ? ` (${item.reason})` : ''}`
                    )
            }
        }

        if (options.sourceIsVietnamese) {
            const left = target.prose.filter((text) => VIETNAMESE.test(text))
            if (left.length)
                warnings.push(
                    `${left.length} piece(s) of text still contain Vietnamese letters (fine for a quoted label), the first: ${JSON.stringify(left[0].slice(0, 80))}`
                )
        }

        return { errors, warnings }
    }

    return { analyze, compare, schema }
}
