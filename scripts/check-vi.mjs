/* global process */
// Checks the Vietnamese component overrides against the contracts: same structure, nothing lost.
// Usage: node scripts/check-vi.mjs [id ...]   (no ids = every override that exists; --missing lists components without one)
import * as fs from 'fs'
import * as path from 'path'
import yaml from 'js-yaml'

import { loadContracts } from '../src/lib/content/contracts.mjs'

const dir = path.resolve('src/content/vi/components')
const args = process.argv.slice(2)
const contracts = loadContracts()
const ids = args.filter((a) => !a.startsWith('--'))
const errors = []

if (args.includes('--missing')) {
  const missing = contracts.filter((c) => !fs.existsSync(path.join(dir, `${c.id}.md`))).map((c) => c.id)
  console.log(`${missing.length} without override: ${missing.join(' ')}`)
  process.exit(0)
}

const fences = (text) => (text.match(/^\s*```/gm) ?? []).length
const codeSpans = (text) => new Set(text.match(/`[^`\n]+`/g) ?? [])
const headings = (text) => (text.match(/^#{1,6}\s/gm) ?? []).length

for (const contract of contracts) {
  const c = contract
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

if (errors.length) { console.log(errors.join('\n')); process.exit(1) }
console.log('vi overrides ok')
