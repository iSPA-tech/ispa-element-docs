/* global process */
// Snapshots what the site shows of ispa-element, so it builds without the sibling checkouts (for example on Vercel):
//   src/generated/examples.json   the example sources of every platform, by component and name
//   src/generated/platforms.json  the platforms each component exists on
// The pictures of the native samples come from scripts/native-pictures.mjs.
// Usage: node scripts/sync-examples.mjs [--check] [--library=<path>] [path-to-element-mendix-widget]
// The library can also come from ELEMENT_LIBRARY_PATH; default ../ispa-element.
// The compiled styles must be there (`pnpm --filter @ispa-tech/element-css build` in ispa-element): they say what plain HTML has.
import * as fs from 'fs'
import * as path from 'path'

import { libraryPath } from '../src/lib/content/library.mjs'

const args = process.argv.slice(2)
// --check writes nothing and fails when the committed files differ; it does nothing without the sibling checkouts.
const check = args.includes('--check')
const paths = args.filter((arg) => !arg.startsWith('--'))
const element = libraryPath(args)
const mendix = path.resolve(paths[0] ?? '../element-mendix-widget')
const generated = path.resolve('src/generated')

const needed = [path.join(element, 'packages/css/dist'), path.join(mendix, 'packages')]
if (check && (needed.some((dir) => !fs.existsSync(dir)) || process.env.ELEMENT_CONTRACTS_SOURCE === 'snapshot')) {
  console.log('examples snapshot: not compared (a sibling checkout or its compiled styles are missing, or snapshot mode)')
  process.exit(0)
}

function list(dir) {
  if (!fs.existsSync(dir)) throw new Error(`Not found: ${dir}`)
  return fs.readdirSync(dir, { withFileTypes: true })
}

function collect(dir, ext) {
  const result = {}
  for (const entry of list(path.join(element, dir))) {
    if (!entry.isDirectory()) continue
    const folder = path.join(element, dir, entry.name)
    const files = fs.readdirSync(folder).filter((file) => file.endsWith(ext)).sort()
    if (!files.length) continue
    result[entry.name] = Object.fromEntries(
      files.map((file) => [file.slice(0, -ext.length), clean(fs.readFileSync(path.join(folder, file), 'utf8'))]),
    )
  }
  return result
}

/** The native packages have one sample for each component, in one folder. Dart writes the names of files with underscores. */
function collectFlat(dir, ext) {
  return Object.fromEntries(
    list(path.join(element, dir))
      .filter(({ name }) => name.endsWith(ext))
      .map(({ name }) => [
        name.slice(0, -ext.length).replaceAll('_', '-'),
        { basic: clean(fs.readFileSync(path.join(element, dir, name), 'utf8')) },
      ]),
  )
}

// The mark that the browser checks look for, and the path inside the repository, are not part of an example.
const clean = (source) =>
  source
    .replace(/ data-gate-target(?:="")?/g, '')
    .replaceAll("'../../src/index.ts'", "'@ispa-tech/element-astro'")
    .trimEnd()

const sources = {
  vue: collect('apps/docs/src/examples', '.vue'),
  blade: collect('apps/docs/src/blade', '.blade.php'),
  react: collect('apps/docs/src/react', '.tsx'),
  html: collect('apps/docs/src/html', '.html'),
  astro: collect('packages/astro/examples', '.astro'),
  svelte: collect('apps/docs/src/svelte', '.svelte'),
  'react-native': collectFlat('packages/react-native/example/src/examples', '.tsx'),
  flutter: collectFlat('packages/flutter/example/lib/examples', '.dart'),
}
const ids = [...new Set(Object.values(sources).flatMap((source) => Object.keys(source)))].sort()
const examples = Object.fromEntries(
  ids.map((id) => [id, Object.fromEntries(Object.entries(sources).flatMap(([platform, source]) => (source[id] ? [[platform, source[id]]] : [])))]),
)

const read = (file) => fs.readFileSync(path.join(element, file), 'utf8')
const files = (dir, ext) => new Set(list(path.join(element, dir)).flatMap(({ name }) => (name.endsWith(ext) ? [name.slice(0, -ext.length)] : [])))
/** The components among the exports of a package. The types beside them have names of their own. */
const exported = (file) => new Set(read(file).replace(/\btype (?:\{[^}]*\}|\w+)/g, '').match(/\bI[A-Z]\w*/g))
/** The components in the source of a native package: what a pattern finds in its files. */
const declared = (dir, ext, pattern) =>
  new Set([...files(dir, ext)].flatMap((name) => [...read(`${dir}/${name}${ext}`).matchAll(pattern)].map((match) => match[1])))
const pascal = (id) => id.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join('')

const vue = files('packages/vue/src/components', '.vue')
const blade = files('packages/blade/resources/views/components', '.blade.php')
const react = exported('packages/react/src/index.ts')
const astro = exported('packages/astro/src/index.ts')
const svelte = exported('packages/svelte/src/index.ts')
// The native packages show messages with an IToaster in the app, and draw icons in their foundation.
const reactNative = declared('packages/react-native/src/components', '.tsx', /^export (?:function|const) (I[A-Z]\w*)/gm).add('IIcon')
const flutter = declared('packages/flutter/lib/src/components', '.dart', /^class (I[A-Z]\w*)[^{]* extends \w*Widget\b/gm).add('IIcon')
const native = (names, id) => names.has(id === 'toast' ? 'IToaster' : `I${pascal(id)}`)
const styles = files('packages/css/dist', '.css')
const tags = read('packages/html/src/index.ts')
const widgets = new Set(list(path.join(mendix, 'packages')).map(({ name }) => name))

const has = {
  vue: (id) => vue.has(`i-${id}`),
  blade: (id) => blade.has(id),
  react: (id) => react.has(`I${pascal(id)}`),
  // A class, or a tag alone.
  html: (id) => styles.has(id) || tags.includes(`'ispa-${id}'`),
  astro: (id) => astro.has(`I${pascal(id)}`),
  svelte: (id) => svelte.has(`I${pascal(id)}`),
  'react-native': (id) => native(reactNative, id),
  flutter: (id) => native(flutter, id),
  mendix: (id) => widgets.has(id.replaceAll('-', '')),
}
const components = [...files('packages/contracts/components', '.md')].sort()
const platforms = Object.fromEntries(components.map((id) => [id, Object.keys(has).filter((platform) => has[platform](id))]))

const outputs = { 'examples.json': examples, 'platforms.json': platforms }
if (check) {
  const stale = Object.entries(outputs).filter(
    ([name, data]) => fs.readFileSync(path.join(generated, name), 'utf8') !== JSON.stringify(data, null, 2) + '\n',
  )
  if (stale.length) {
    console.error(`examples snapshot is stale, run "npm run sync" and commit src/generated: ${stale.map(([name]) => name).join(', ')}`)
    process.exit(1)
  }
  console.log('examples snapshot: up to date')
  process.exit(0)
}

fs.mkdirSync(generated, { recursive: true })
for (const [name, data] of Object.entries(outputs)) fs.writeFileSync(path.join(generated, name), JSON.stringify(data, null, 2) + '\n')

const count = (platform) => Object.values(sources[platform] ?? {}).reduce((sum, names) => sum + Object.keys(names).length, 0)
for (const platform of Object.keys(has)) {
  const total = Object.values(platforms).filter((names) => names.includes(platform)).length
  console.log(`${platform}: ${total} of ${components.length} components, ${count(platform)} examples`)
}
