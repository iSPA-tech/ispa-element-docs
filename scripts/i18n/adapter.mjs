/* global process */
// What the translation checks need to know about this site. English is the source. A guide is translated as a whole
// file; a component page is generated from its contract, so only the prose is translated, into an override file with
// `summary`, `keyboard`, `reduced` and the body. The shared logic is in lib.mjs.
import * as fs from 'node:fs'
import * as path from 'node:path'

import Markdoc from '@markdoc/markdoc'
import { slugifyWithCounter } from '@sindresorhus/slugify'
import yaml from 'js-yaml'

import { assertSlug, countWords, createToolkit, gitBlobId, hashData, normalize, readGlossary, sha256, splitFrontmatter } from './lib.mjs'

const CONTENT = path.join('src', 'content')
// The committed snapshot, so that a result does not depend on a checkout of the library next to this repository.
const CONTRACTS = path.join('src', 'generated', 'contracts')
const OVERRIDE_KEYS = ['summary', 'keyboard', 'reduced']
// Pieces of a keyboard or motion line that a translation never changes: API names, literals and numbers.
const ANCHOR = /[a-z]+(?:[A-Z][a-z0-9]*)+|[a-z][a-z0-9]*(?:[.:][a-z0-9-]+)+|\baria-[a-z]+\b|\b(?:true|false|null)\b|\d+(?:[.,]\d+)*/g

export function createAdapter(root = process.cwd()) {
  const config = JSON.parse(fs.readFileSync(path.join(root, 'i18n', 'config.json'), 'utf8'))
  const toolkit = createToolkit({ Markdoc, yaml, slugifyWithCounter }, config.tags)
  const cache = new Map()

  const isComponent = (slug) => slug.startsWith('components/')
  const idOf = (slug) => slug.slice('components/'.length)
  const dirOf = (slug) => (slug === 'index' ? '' : slug)
  const guideRel = (locale, slug) => path.join(CONTENT, locale, dirOf(slug), 'page.md')
  const overrideRel = (locale, slug) => path.join(CONTENT, locale, 'components', `${idOf(slug)}.md`)
  const contractRel = (slug) => path.join(CONTRACTS, `${idOf(slug)}.md`)
  const targetRel = (locale, slug) => (isComponent(slug) ? overrideRel(locale, slug) : guideRel(locale, slug))

  function collectGuides(dir, base) {
    if (!fs.existsSync(dir)) return []
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      if (entry.isDirectory()) return collectGuides(path.join(dir, entry.name), base)
      if (entry.name !== 'page.md') return []
      const rel = path.relative(base, dir).split(path.sep).join('/')
      return [rel === '' ? 'index' : rel]
    })
  }

  function collectComponents(dir) {
    if (!fs.existsSync(dir)) return []
    return fs
      .readdirSync(dir)
      .filter((file) => file.endsWith('.md'))
      .map((file) => `components/${file.slice(0, -3)}`)
  }

  function read(rel) {
    const file = path.join(root, rel)
    if (!fs.existsSync(file)) return null
    const stat = fs.statSync(file)
    const key = `${rel}:${stat.mtimeMs}:${stat.size}`
    if (!cache.has(key)) cache.set(key, fs.readFileSync(file))
    return cache.get(key)
  }

  function analysisOf(rel) {
    const buffer = read(rel)
    if (!buffer) return null
    const key = `analysis:${rel}:${gitBlobId(buffer)}`
    if (!cache.has(key)) cache.set(key, toolkit.analyze(buffer.toString('utf8')))
    return cache.get(key)
  }

  /** The translated parts of a contract, and everything else as its structure. */
  function contract(slug) {
    const buffer = read(contractRel(slug))
    if (!buffer) return null
    const { frontmatter, body } = splitFrontmatter(buffer.toString('utf8'))
    const data = yaml.load(frontmatter ?? '') ?? {}
    const keyboard = (data.keyboard ?? []).map((row) => row.action)
    const reduced = (data.motion ?? []).map((row) => row.reduced)
    const prose = { summary: data.summary, keyboard, reduced, body: body.trim() }
    const structure = {
      ...data,
      summary: undefined,
      keyboard: (data.keyboard ?? []).map((row) => ({ ...row, action: undefined })),
      motion: (data.motion ?? []).map((row) => ({ ...row, reduced: undefined })),
    }
    return { buffer, prose, structure, analysis: toolkit.analyze(body.trim()) }
  }

  function source(slug) {
    if (isComponent(slug)) {
      const item = contract(slug)
      if (!item) return null
      return {
        kind: 'component',
        sourceLocale: config.sourceLocale,
        sourcePath: contractRel(slug),
        sourceHash: hashData(item.prose),
        structureHash: hashData(JSON.parse(JSON.stringify(item.structure))),
        sourceRevision: gitBlobId(item.buffer),
        words: item.analysis.words + countWords([item.prose.summary, ...item.prose.keyboard, ...item.prose.reduced].join(' ')),
      }
    }
    const rel = guideRel(config.sourceLocale, slug)
    const buffer = read(rel)
    if (!buffer) return null
    const analysis = analysisOf(rel)
    return {
      kind: 'guide',
      sourceLocale: config.sourceLocale,
      sourcePath: rel,
      sourceHash: sha256(normalize(buffer.toString('utf8'))),
      structureHash: analysis.structureHash,
      sourceRevision: gitBlobId(buffer),
      words: analysis.words,
    }
  }

  /** Headings of the page a link lands on: the translation, or the English page the site falls back to. */
  function landing(locale, slug) {
    for (const item of [locale, ...(config.fallback[locale] ?? [])]) {
      if (isComponent(slug)) {
        if (item === config.sourceLocale) return contract(slug)?.analysis ?? null
        const buffer = read(overrideRel(item, slug))
        if (buffer) return toolkit.analyze(splitFrontmatter(buffer.toString('utf8')).body.trim())
      } else {
        const analysis = analysisOf(guideRel(item, slug))
        if (analysis) return analysis
      }
    }
    return null
  }

  /** The page of the patterns gets its entries from the library, so its Markdown has no headings for them. */
  function isPattern(id) {
    const buffer = read('src/generated/patterns.json')
    return buffer !== null && JSON.parse(buffer.toString('utf8')).patterns.some((pattern) => pattern.id === id)
  }

  function checkAnchors(locale, candidate, result, sameFolder) {
    for (const { target, fragment } of candidate.fragments) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue
      // In a contract a link to another component is written "button.md#anchor".
      const slug = sameFolder && /^[a-z0-9-]+\.md$/.test(target) ? `components/${target.slice(0, -3)}` : target.replace(/^\/+|\/+$/g, '') || 'index'
      const page = target === '' ? candidate : landing(locale, slug)
      if (!page) result.warnings.push(`link "${target}#${fragment}": the page was not found, the anchor was not checked`)
      else if (!page.headings.some((heading) => heading.id === fragment) && !(slug === 'patterns' && isPattern(fragment))) {
        result.errors.push(`link "${target}#${fragment}": no heading with this id on the page the link lands on`)
      }
    }
  }

  const anchors = (text) => String(text).match(ANCHOR) ?? []

  function validateComponent(locale, slug, text) {
    const item = contract(slug)
    if (!item) return { errors: ['the contract does not exist'], warnings: [] }
    const { frontmatter, body } = splitFrontmatter(text)
    if (frontmatter === null) return { errors: ['no front matter'], warnings: [] }
    let data
    try {
      data = yaml.load(frontmatter) ?? {}
    } catch (error) {
      return { errors: [`front matter is not YAML: ${error.message.split('\n')[0]}`], warnings: [] }
    }

    const candidate = toolkit.analyze(body.trim())
    const result = toolkit.compare(item.analysis, candidate, { glossary: readGlossary(root, locale) })
    const fail = (message) => result.errors.push(message)

    const other = Object.keys(data).filter((key) => !OVERRIDE_KEYS.includes(key))
    if (other.length) fail(`front matter takes only summary, keyboard and reduced, not: ${other.join(', ')}`)
    if (typeof data.summary !== 'string' || data.summary.trim() === '') fail('summary missing')
    else if (data.summary.trim() === String(item.prose.summary).trim()) fail('summary left untranslated')
    if (/\{%/.test(text)) fail('contains "{%"')
    if (candidate.headings[0]?.level !== 1 || candidate.headings[0]?.text !== item.analysis.headings[0]?.text) {
      fail('first line must be the same "# Title" as the contract')
    }

    for (const [key, rows] of [['keyboard', item.prose.keyboard], ['reduced', item.prose.reduced]]) {
      const given = data[key] ?? []
      if (!Array.isArray(given) || given.length !== rows.length) {
        fail(`${key} needs ${rows.length} entries, has ${Array.isArray(given) ? given.length : 'no list'}`)
        continue
      }
      rows.forEach((row, index) => {
        const line = given[index]
        // The page prints an entry as it is, next to the keys of the contract.
        if (typeof line !== 'string' || line.trim() === '') return fail(`${key}[${index + 1}] must be a plain string, only the action`)
        if (line.trim() === String(row).trim() && countWords(line) >= 3) fail(`${key}[${index + 1}] left untranslated`)
        const lost = anchors(row).filter((token) => !anchors(line).includes(token))
        if (lost.length) {
          fail(`${key}[${index + 1}] does not name ${lost.map((token) => `"${token}"`).join(', ')} as line ${index + 1} of the contract does: lines swapped, or a name was translated`)
        }
      })
    }
    if (item.prose.keyboard.length + item.prose.reduced.length > 0) {
      result.warnings.push('keyboard and reduced lines are matched to the contract by position: a person reads them against the keys')
    }

    checkAnchors(locale, candidate, result, true)
    return result
  }

  function validate(locale, slug, text) {
    if (isComponent(slug)) return validateComponent(locale, slug, text)
    const from = analysisOf(guideRel(config.sourceLocale, slug))
    if (!from) return { errors: ['the source page does not exist'], warnings: [] }
    const candidate = toolkit.analyze(text)
    const result = toolkit.compare(from, candidate, {
      identicalFrontmatter: config.identicalFrontmatter,
      glossary: readGlossary(root, locale),
    })
    checkAnchors(locale, candidate, result, false)
    return result
  }

  return {
    root,
    config,
    toolkit,
    slugs: () => [...collectGuides(path.join(root, CONTENT, config.sourceLocale), path.join(root, CONTENT, config.sourceLocale)), ...collectComponents(path.join(root, CONTRACTS))].sort(),
    targets: (locale) =>
      [
        ...collectGuides(path.join(root, CONTENT, locale), path.join(root, CONTENT, locale)),
        ...collectComponents(path.join(root, CONTENT, locale, 'components')),
      ].sort(),
    source,
    excluded: (slug) => config.exclude.find((item) => slug === item.prefix || slug.startsWith(item.prefix + '/'))?.reason ?? null,
    targetRel: (locale, slug) => targetRel(locale, assertSlug(slug)),
    targetBase: (locale) => path.join(CONTENT, locale),
    validate,
    /** Files a translator reads for one page, relative to the root. */
    material: (slug) => {
      const vietnamese = targetRel('vi', slug)
      return {
        source: isComponent(slug) ? contractRel(slug) : guideRel(config.sourceLocale, slug),
        reference: fs.existsSync(path.join(root, vietnamese)) ? [vietnamese] : [],
        note: isComponent(slug)
          ? 'Translate only summary, the action of each keyboard row, the reduced text of each motion row, and the body. The override file has front matter with summary, keyboard (one string per row, same order) and reduced (one string per row, same order), then the body.'
          : undefined,
      }
    },
  }
}
