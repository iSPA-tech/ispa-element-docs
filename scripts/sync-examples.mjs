// Snapshots the example sources of the harness (ispa-element/apps/docs/src) into src/generated/examples.json,
// so the site builds without the sibling checkout (for example on Vercel).
// Usage: node scripts/sync-examples.mjs [path-to-apps/docs/src]
import * as fs from 'fs'
import * as path from 'path'

const src = path.resolve(process.argv[2] ?? '../ispa-element/apps/docs/src')
const out = path.resolve('src/generated/examples.json')

function collect(dir, ext) {
  const result = {}
  if (!fs.existsSync(dir)) return result
  for (const id of fs.readdirSync(dir).sort()) {
    const idDir = path.join(dir, id)
    if (!fs.statSync(idDir).isDirectory()) continue
    const files = fs.readdirSync(idDir).filter((f) => f.endsWith(ext)).sort()
    if (files.length === 0) continue
    result[id] = {}
    for (const file of files) {
      result[id][file.slice(0, -ext.length)] = fs.readFileSync(path.join(idDir, file), 'utf8').trimEnd()
    }
  }
  return result
}

const vue = collect(path.join(src, 'examples'), '.vue')
const blade = collect(path.join(src, 'blade'), '.blade.php')
const ids = [...new Set([...Object.keys(vue), ...Object.keys(blade)])].sort()
const data = Object.fromEntries(ids.map((id) => [id, { vue: vue[id] ?? {}, blade: blade[id] ?? {} }]))

fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, JSON.stringify(data, null, 2) + '\n')
console.log(`examples: ${ids.length} components, ${Object.values(vue).reduce((n, o) => n + Object.keys(o).length, 0)} vue, ${Object.values(blade).reduce((n, o) => n + Object.keys(o).length, 0)} blade -> ${out}`)
