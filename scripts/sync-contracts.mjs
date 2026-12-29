/* global process */
// Snapshots what the site reads of packages/contracts in ispa-element, so it builds without the sibling checkout
// (for example on Vercel): the behavior contracts, the component registry, the adapter status and the version.
// Usage: node scripts/sync-contracts.mjs [--check] [--library=<path>]   (or ELEMENT_LIBRARY_PATH; default ../ispa-element)
//   --check  write nothing; fail when the committed snapshot differs from the sources. Does nothing without the
//            sibling checkout, and when ELEMENT_CONTRACTS_SOURCE=snapshot says to build from the committed copy.
import * as fs from 'fs'
import * as path from 'path'

import { libraryPath } from '../src/lib/content/library.mjs'

const args = process.argv.slice(2)
const check = args.includes('--check')
const src = path.join(libraryPath(args), 'packages/contracts')
const out = path.resolve('src/generated')

if (check && (!fs.existsSync(src) || process.env.ELEMENT_CONTRACTS_SOURCE === 'snapshot')) {
  console.log('contracts snapshot: not compared (no sibling checkout, or ELEMENT_CONTRACTS_SOURCE=snapshot)')
  process.exit(0)
}
if (!fs.existsSync(path.join(src, 'components'))) throw new Error(`Contracts package not found: ${src}`)

/** The files under a folder, or the file itself, as paths relative to `base`. */
function filesUnder(base, name) {
  const full = path.join(base, name)
  if (!fs.existsSync(full)) return []
  if (!fs.statSync(full).isDirectory()) return [name]
  return fs.readdirSync(full).flatMap((child) => filesUnder(base, path.join(name, child)))
}

const expected = new Map()
const take = (from, to) => expected.set(to, fs.readFileSync(path.join(src, from), 'utf8'))
for (const file of filesUnder(src, 'components').filter((file) => file.endsWith('.md'))) {
  take(file, path.join('contracts', path.basename(file)))
}
for (const file of filesUnder(src, 'registry')) take(file, file)
take('adapter-status.json', 'adapter-status.json')
// Versions with verification states publish the schema that names them.
if (fs.existsSync(path.join(src, 'registry-entry.schema.json'))) take('registry-entry.schema.json', 'registry-entry.schema.json')
const { version } = JSON.parse(fs.readFileSync(path.join(src, 'package.json'), 'utf8'))
expected.set('contracts-version.json', JSON.stringify({ version }) + '\n')

const roots = ['contracts', 'registry', 'adapter-status.json', 'contracts-version.json', 'registry-entry.schema.json']

if (check) {
  const present = new Set(roots.flatMap((root) => filesUnder(out, root)))
  const stale = [
    ...[...expected].filter(([file, content]) => !present.has(file) || fs.readFileSync(path.join(out, file), 'utf8') !== content).map(([file]) => file),
    ...[...present].filter((file) => !expected.has(file)),
  ]
  if (stale.length) {
    console.error(`contracts snapshot is stale, run "npm run sync" and commit src/generated:\n  ${stale.slice(0, 20).join('\n  ')}`)
    process.exit(1)
  }
  console.log(`contracts snapshot: up to date (${expected.size} files)`)
} else {
  for (const root of roots) fs.rmSync(path.join(out, root), { recursive: true, force: true })
  for (const [file, content] of expected) {
    fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true })
    fs.writeFileSync(path.join(out, file), content)
  }
  console.log(`contracts: ${expected.size} files of ${version} -> ${out}`)
}
