/* global process */
// Snapshots the behavior contracts of ispa-element (packages/contracts/components) into src/generated/contracts,
// so the site builds without the sibling checkout (for example on Vercel).
// Usage: node scripts/sync-contracts.mjs [path-to-contracts/components]
import * as fs from 'fs'
import * as path from 'path'

const src = path.resolve(process.argv[2] ?? '../ispa-element/packages/contracts/components')
const out = path.resolve('src/generated/contracts')

if (!fs.existsSync(src)) throw new Error(`Contracts directory not found: ${src}`)
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
const files = fs.readdirSync(src).filter((file) => file.endsWith('.md'))
for (const file of files) fs.copyFileSync(path.join(src, file), path.join(out, file))
console.log(`contracts: ${files.length} files -> ${out}`)
