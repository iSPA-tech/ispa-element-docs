/* global process */
// The registry's groups.json is the source of the component groups. The list in src/lib/content/groups.mjs is only
// for a version without that file; this fails when both exist and disagree, and when a group has no Vietnamese name.
// Usage: node scripts/check-groups.mjs [--library=<path>]
import * as fs from 'fs'
import * as path from 'path'

import { compareGroups, fallbackGroups } from '../src/lib/content/groups.mjs'
import { labels } from '../src/lib/content/labels.mjs'
import { libraryPath } from '../src/lib/content/library.mjs'

const files = [
  path.resolve('src/generated/registry/groups.json'),
  path.join(libraryPath(), 'packages/contracts/registry/groups.json'),
].filter((file) => fs.existsSync(file) && !(process.env.ELEMENT_CONTRACTS_SOURCE === 'snapshot' && !file.startsWith(path.resolve('src'))))

const errors = []
for (const file of files) {
  const source = JSON.parse(fs.readFileSync(file, 'utf8'))
  errors.push(...compareGroups(source, fallbackGroups).map((error) => `${file}: ${error}`))
  errors.push(...source.order.filter((group) => !labels.vi.groups[group]).map((group) => `group "${group}" has no Vietnamese name in labels.mjs`))
}
if (errors.length) {
  console.error(`component groups disagree (fix src/lib/content/groups.mjs to match the registry):\n  ${errors.join('\n  ')}`)
  process.exit(1)
}
console.log(files.length ? `component groups: the fallback list matches ${files.length} groups.json` : 'component groups: no groups.json, the fallback list is used')
