/* global process */
/**
 * Copies a built example of ispa-element into `public/showcase/<app>`, where the site serves it.
 *
 *   (in ispa-element/examples/library-management)  npm ci && npm run build -- --base=/showcase/library/
 *   npm run sync:showcase library -- --from=<that folder>
 *
 *   (in ispa-element/examples/project-tasks)       npm ci && npm run build -- --base=/showcase/projects/
 *   npm run sync:showcase projects -- --from=<that folder>
 *
 *   (in ispa-element/examples/playground)          npm ci && composer install && npm run build
 *   npm run sync:playground -- --from=<that folder>
 *
 *   (in ispa-element/examples/patterns)            npm ci && composer install && npm run build -- --base=/showcase/patterns/
 *   npm run sync:patterns -- --from=<that folder>
 *
 *   npm run sync:showcase courses -- --from=<ispa-element/examples/course-registration>
 *   Laravel draws that application, so there is no build to copy: only the components it uses are noted.
 *
 * `--commit=<SHA of ispa-element>` names another commit than the one that is checked out.
 * The files are committed, because the site is built without the library repository beside it.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'

import { patternData } from './patterns.mjs'
import { addSocialTags } from './social-tags.mjs'

const apps = {
    library: { pages: ['index.html'] },
    projects: { pages: ['index.html'], adapter: 'element-react' },
    courses: { pages: [], adapter: 'element-alpine' },
    playground: { pages: ['vue.html', 'react.html', 'blade.html'], after: playground },
    patterns: { pages: ['vue.html', 'react.html'], after: patterns },
}

const [app, ...rest] = process.argv.slice(2)
const options = Object.fromEntries(rest.map((arg) => arg.replace(/^--/, '').split('=')))
if (!apps[app]) throw new Error(`Name the application: ${Object.keys(apps).join(', ')}`)
if (!options.from) throw new Error('Pass --from=<folder of the example>')

const from = path.resolve(options.from)
const dist = path.join(from, 'dist')
for (const page of apps[app].pages) {
    const file = path.join(dist, page)
    if (!existsSync(file)) throw new Error(`${file} does not exist. Build the example first.`)
    if (!readFileSync(file, 'utf8').includes(`"/showcase/${app}/assets/`)) throw new Error(`Build the example with --base=/showcase/${app}/`)
}
// The addresses of the previews are for the pages that frame them; the header says so too (next.config.mjs).
if (!['patterns', 'courses'].includes(app) && !/<meta name="robots" content="noindex/.test(readFileSync(path.join(dist, apps[app].pages[0]), 'utf8'))) {
    throw new Error(`${apps[app].pages[0]} has lost its noindex`)
}

const target = path.resolve('public/showcase', app)
if (apps[app].pages.length) {
    rmSync(target, { recursive: true, force: true })
    cpSync(dist, target, { recursive: true })
    if (['library', 'projects'].includes(app)) addSocialTags(path.join(target, 'index.html'), app)
}

/** The components that the source of an application names, `<IButton>`, `<i-button>` or `<x-ispa::button>`, by the id of their page. */
function componentsOf(folder) {
    const known = Object.keys(JSON.parse(readFileSync('src/generated/platforms.json', 'utf8')))
    const kebab = (name) => name.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase()
    const found = new Set()
    for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile() || !/\.(vue|tsx|php)$/.test(entry.name)) continue
        const text = readFileSync(path.join(entry.parentPath, entry.name), 'utf8')
        for (const [, name] of text.matchAll(/<I([A-Z]\w+)/g)) found.add(kebab(name))
        for (const [, name] of text.matchAll(/<(?:i-|x-ispa::)([\w-]+)/g)) found.add(name)
    }
    // A part of a component, such as an option, has no page.
    return [...found].filter((id) => known.includes(id)).sort()
}

/** The definitions are a module without imports, so the site has the same controls and the same code as the previews. */
function playground() {
    const folder = path.resolve('src/generated/playground')
    rmSync(folder, { recursive: true, force: true })
    mkdirSync(folder, { recursive: true })
    for (const file of ['definitions.ts', 'registry-check.ts']) cpSync(path.join(from, 'src', file), path.join(folder, file))
}

/** The texts go into the page. The sources are files that a reader loads with the pattern. */
function patterns() {
    rmSync(path.join(target, 'patterns.json'), { force: true })
    const { list, sources } = patternData(JSON.parse(readFileSync(path.join(dist, 'patterns.json'), 'utf8')), path.resolve(from, '../..'))
    writeFileSync('src/generated/patterns.json', JSON.stringify(list, null, 1) + '\n')
    mkdirSync(path.join(target, 'sources'))
    for (const [id, files] of Object.entries(sources)) writeFileSync(path.join(target, 'sources', `${id}.json`), JSON.stringify(files) + '\n')
    console.log(`${list.patterns.length} patterns, ${readdirSync(path.join(target, 'sources')).length} with sources`)
}
apps[app].after?.()

const commit = options.commit ?? execFileSync('git', ['-C', from, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const packages = JSON.parse(readFileSync(path.join(from, 'package.json'), 'utf8'))
const version = { ...packages.devDependencies, ...packages.dependencies }[`@ispa-tech/${apps[app].adapter ?? 'element-vue'}`]
const source = { library: 'src', projects: 'src', courses: 'resources/views' }[app]
const file = 'src/generated/showcase.json'
const versions = { ...JSON.parse(readFileSync(file, 'utf8')), [app]: { commit, element: version, ...(source && { components: componentsOf(path.join(from, source)) }) } }
writeFileSync(file, JSON.stringify(versions, null, 2) + '\n')
console.log(`showcase/${app}: ${commit.slice(0, 8)}, iSPA Element ${version}`)
