/* global process */
// Checks the translated pages of one locale.
//
//   node scripts/check-locale.mjs <locale> [id ...]   every component override of the locale against the contracts
//   node scripts/check-locale.mjs <locale> --missing  lists the components without an override
//   node scripts/check-locale.mjs <locale> --release  every page translated, current and reviewed (check:i18n:release)
//
// For every locale: same structure as the contract, nothing lost. For a locale that is translated through the manifest
// (i18n/config.json, `targetLocales`) the guides and overrides are checked against it as well: a pilot page without a
// translation and a translated page with a wrong structure fail; a page outside the pilot that is not translated yet
// only counts in the coverage. scripts/check-vi.mjs is the same check for Vietnamese.
import * as fs from 'fs'
import * as path from 'path'
import { pathToFileURL } from 'url'
import yaml from 'js-yaml'

import { loadContracts } from '../src/lib/content/contracts.mjs'
import { createAdapter } from './i18n/adapter.mjs'
import { checkProblems, collectStatus, coverage, releaseProblems } from './i18n/lib.mjs'

const fences = (text) => (text.match(/^\s*```/gm) ?? []).length
const codeSpans = (text) => new Set(text.match(/`[^`\n]+`/g) ?? [])
const headings = (text) => (text.match(/^#{1,6}\s/gm) ?? []).length

/** @returns {string[]} one line per problem */
export function checkOverrides(locale, ids = []) {
  const dir = path.resolve('src/content', locale, 'components')
  const errors = []
  for (const c of loadContracts()) {
    if (ids.length && !ids.includes(c.id)) continue
    const file = path.join(dir, `${c.id}.md`)
    if (!fs.existsSync(file)) continue
    const raw = fs.readFileSync(file, 'utf8')
    const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
    const fail = (msg) => errors.push(`${c.id}: ${msg}`)
    if (!match) { fail('no front-matter'); continue }
    const data = yaml.load(match[1]) ?? {}
    const body = match[2].trim()
    if (!data.summary || typeof data.summary !== 'string') fail('summary missing')
    const kb = c.data.keyboard?.length ?? 0
    if ((data.keyboard?.length ?? 0) !== kb) fail(`keyboard needs ${kb} entries, has ${data.keyboard?.length ?? 0}`)
    const mo = c.data.motion?.length ?? 0
    if ((data.reduced?.length ?? 0) !== mo) fail(`reduced needs ${mo} entries, has ${data.reduced?.length ?? 0}`)
    // The page prints an entry as it is, next to the keys of the contract: an object would come out as "[object Object]".
    if ([...(data.keyboard ?? []), ...(data.reduced ?? [])].some((entry) => typeof entry !== 'string')) fail('keyboard and reduced take plain strings, only the action')
    if (!/^# /m.test(body) || body.match(/^# (.+)$/m)[1] !== c.body.match(/^# (.+)$/m)?.[1]) fail('first line must be the same "# Title" as the contract')
    if (fences(body) !== fences(c.body)) fail(`code fences: ${fences(body)} vs ${fences(c.body)} in the contract`)
    if (headings(body) !== headings(c.body)) fail(`headings: ${headings(body)} vs ${headings(c.body)} in the contract`)
    const lost = [...codeSpans(c.body)].filter((s) => !codeSpans(body).has(s))
    if (lost.length > 0) fail(`inline code missing or changed: ${lost.slice(0, 8).join(' ')}${lost.length > 8 ? ' ...' : ''}`)
    if (/\{%/.test(raw)) fail('contains "{%"')
  }
  return errors
}

export function main(locale, args) {
  if (!/^[a-z]{2}$/.test(locale ?? '')) {
    console.log('Usage: node scripts/check-locale.mjs <locale> [id ...] [--missing | --release]')
    process.exit(2)
  }
  const dir = path.resolve('src/content', locale, 'components')
  if (args.includes('--missing')) {
    const missing = loadContracts().filter((c) => !fs.existsSync(path.join(dir, `${c.id}.md`))).map((c) => c.id)
    console.log(`${missing.length} without override: ${missing.join(' ')}`)
    process.exit(0)
  }

  const ids = args.filter((a) => !a.startsWith('--'))
  const release = args.includes('--release')
  if (release && ids.length) {
    console.log('--release checks the whole site: name no component')
    process.exit(2)
  }
  const errors = checkOverrides(locale, ids)

  const adapter = createAdapter()
  if (release && !adapter.config.targetLocales.includes(locale)) errors.push(`${locale} is not a target language of i18n/config.json`)
  if (adapter.config.targetLocales.includes(locale) && ids.length === 0) {
    const status = collectStatus(adapter, locale, 'all')
    const numbers = coverage(status)
    for (const problem of release ? releaseProblems(status, adapter.config) : checkProblems(status)) errors.push(problem)
    console.log(`${locale}: ${numbers.translated} of ${numbers.pages} pages translated`)
  }

  if (errors.length) { console.log(errors.join('\n')); process.exit(1) }
  console.log(release ? `${locale} translations ready for a release` : `${locale} overrides ok`)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv[2], process.argv.slice(3))
