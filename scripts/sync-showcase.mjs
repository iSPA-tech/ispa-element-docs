/* global process */
/**
 * Copies the built Library Management example into `public/showcase/library`, where the site serves it.
 *
 *   (in ispa-element/examples/library-management)  npm ci && npm run build -- --base=/showcase/library/
 *   node scripts/sync-showcase.mjs --from=<that folder> [--commit=<SHA of ispa-element>]
 *
 * The files are committed, because the site is built without the library repository beside it.
 */
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'

const options = Object.fromEntries(process.argv.slice(2).map((arg) => arg.replace(/^--/, '').split('=')))
if (!options.from) throw new Error('Pass --from=<folder of the example>')

const from = path.resolve(options.from)
const index = path.join(from, 'dist/index.html')
if (!existsSync(index)) throw new Error(`${index} does not exist. Build the example first.`)

const html = readFileSync(index, 'utf8')
if (!html.includes('"/showcase/library/assets/')) throw new Error('Build the example with --base=/showcase/library/')
if (!/<meta name="robots" content="noindex/.test(html)) throw new Error('index.html has lost its noindex')

const target = path.resolve('public/showcase/library')
rmSync(target, { recursive: true, force: true })
cpSync(path.join(from, 'dist'), target, { recursive: true })

const commit = options.commit ?? execFileSync('git', ['-C', from, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const version = JSON.parse(readFileSync(path.join(from, 'package.json'), 'utf8')).dependencies['@ispa-tech/element-vue']
writeFileSync('src/generated/showcase.json', JSON.stringify({ library: { commit, element: version } }, null, 2) + '\n')
console.log(`showcase/library: ${commit.slice(0, 8)}, iSPA Element ${version}`)
