/* global process */
// The two shapes of the registry: with catalog.json and groups.json, and as 2026.12.21 without them.
// Each test syncs a small library into a temporary site folder, so the committed snapshot is never touched.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { fallbackGroups } from '../../src/lib/content/groups.mjs'
import { states } from '../../src/lib/content/registry.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const script = (name) => path.join(root, 'scripts', name)

function write(dir, file, data) {
  fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true })
  fs.writeFileSync(path.join(dir, file), typeof data === 'string' ? data : JSON.stringify(data))
}

/** A library with one component, and an empty site folder. */
function fixture({ catalog, groups = fallbackGroups }) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'element-docs-'))
  const library = path.join(temp, 'library')
  const site = path.join(temp, 'site')
  fs.mkdirSync(site)
  const pkg = path.join(library, 'packages/contracts')
  write(pkg, 'package.json', { version: '1.0.0' })
  write(pkg, 'components/button.md', '---\nid: button\n---\n# Button\n')
  write(pkg, 'adapter-status.json', { components: {} })
  if (catalog) {
    write(pkg, 'registry/catalog.json', { adapters: { vue: { package: 'p', setup: { install: ['npm install p'] } } } })
    write(pkg, 'registry/groups.json', groups)
    write(pkg, 'registry/vue/button.json', { status: 'available', states: {}, examples: {} })
    write(pkg, 'registry-entry.schema.json', { definitions: { state: { properties: { state: { enum: states } } } } })
  } else {
    write(pkg, 'registry/index.json', { adapters: { vue: { package: 'p', install: 'npm install p' } }, components: [] })
  }
  const env = { ...process.env, ELEMENT_LIBRARY_PATH: library }
  delete env.ELEMENT_CONTRACTS_SOURCE
  delete env.ELEMENT_CONTRACTS_DIR
  execFileSync('node', [script('sync-contracts.mjs')], { cwd: site, env })
  return { site, library, env }
}

/** Runs a module of the site against the synced snapshot, as a build without the library would. */
function read({ site, env }, code) {
  const source = `import { registryReference } from '${root}/src/lib/content/registry.mjs'
import { groupOf, groupOrder } from '${root}/src/lib/content/groups.mjs'
console.log(JSON.stringify(${code}))`
  const out = execFileSync('node', ['--input-type=module', '-e', source], {
    cwd: site,
    env: { ...env, ELEMENT_CONTRACTS_SOURCE: 'snapshot' },
  })
  return JSON.parse(out)
}

test('a registry with catalog.json: it is the entry point, and groups.json gives the groups', () => {
  const groups = { order: ['Layout', 'General'], groups: { Layout: ['button'], General: [] } }
  const made = fixture({ catalog: true, groups })
  const [text, group, order] = read(made, "[registryReference('en'), groupOf('button'), groupOrder]")
  assert.match(text, /registry\/catalog\.json/)
  assert.doesNotMatch(text, /index\.json/)
  for (const state of states) assert.ok(text.includes(`\`${state}\``), state)
  for (const kind of ['tested', 'gate', 'documentation', 'missing']) assert.ok(text.includes(`\`${kind}\``), kind)
  assert.equal(group, 'Layout')
  assert.deepEqual(order, ['Layout', 'General', 'Other'])
})

test('a registry without catalog.json and groups.json: index.json and the fallback list', () => {
  const made = fixture({ catalog: false })
  const [text, group] = read(made, "[registryReference('vi'), groupOf('button')]")
  assert.match(text, /registry\/index\.json/)
  assert.doesNotMatch(text, /not_applicable|`gate`/)
  assert.equal(group, 'General')
})

test('check-groups fails when groups.json and the fallback list disagree', () => {
  const run = ({ site, env }) => spawnSync('node', [script('check-groups.mjs')], { cwd: site, env, encoding: 'utf8' })
  assert.equal(run(fixture({ catalog: true })).status, 0)
  assert.equal(run(fixture({ catalog: false })).status, 0)
  const moved = structuredClone(fallbackGroups)
  moved.groups.Layout.push(moved.groups.General.shift())
  const result = run(fixture({ catalog: true, groups: moved }))
  assert.equal(result.status, 1)
  assert.match(result.stderr, /General: -add-to-calendar/)
})

test('the snapshot check sees a library that moved on', () => {
  const made = fixture({ catalog: false })
  write(path.join(made.library, 'packages/contracts'), 'components/new.md', 'x')
  const result = spawnSync('node', [script('sync-contracts.mjs'), '--check'], { cwd: made.site, env: made.env })
  assert.equal(result.status, 1)
})
