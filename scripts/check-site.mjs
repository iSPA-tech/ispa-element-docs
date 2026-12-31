/* global process */
// Crawls a running build of the site: every page of the sitemap, every file of public/ that scripts/build-ai.mjs
// wrote, and every link between them, anchors included.
// Usage: npm run build && npm run start, then: npm run check:site -- http://localhost:3000
import * as fs from 'fs'

import { siteUrl } from '../src/lib/content/site.mjs'

const base = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '')
const types = { html: 'text/html', txt: 'text/plain', md: 'text/markdown', json: 'application/json', xml: 'application/xml' }
const errors = []
const fetched = new Map()

function get(pathname) {
  if (!fetched.has(pathname)) {
    fetched.set(
      pathname,
      fetch(base + pathname).then(async (response) => {
        const text = await response.text()
        const extension = pathname.match(/\.(\w+)$/)?.[1]
        const type = types[extension] ?? (extension ? null : types.html)
        if (response.status !== 200) errors.push(`${pathname}: status ${response.status}`)
        else if (type && !response.headers.get('content-type')?.startsWith(type)) {
          errors.push(`${pathname}: content type ${response.headers.get('content-type')}, expected ${type}`)
        }
        if (text.includes('[object Object]')) errors.push(`${pathname}: contains "[object Object]"`)
        return { status: response.status, text }
      }),
    )
  }
  return fetched.get(pathname)
}

/** Runs `work` on every item, a few at a time. */
async function each(items, work) {
  const queue = [...items]
  await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await work(queue.shift()) }))
}

const links = [] // [from, target path, anchor]
function link(from, href, relativeTo) {
  if (/^(mailto|tel|data):/.test(href)) return
  const url = new URL(href.replace(/&amp;/g, '&'), base + relativeTo)
  if (url.origin !== base && url.origin !== siteUrl) return
  if (url.pathname.startsWith('/_next') || url.pathname.includes('{')) return
  links.push([from, url.pathname, decodeURIComponent(url.hash.slice(1))])
}

async function main() {
  const sitemap = (await get('/sitemap.xml')).text
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  if (!pages.length) errors.push('/sitemap.xml: no pages')
  await each(pages, async (page) => {
    const { text } = await get(page)
    for (const match of text.matchAll(/<(?:a|link)\b[^>]*?\shref="([^"]+)"/g)) link(page, match[1], page)
  })

  // The router of the React application draws nothing at an address without the final slash; the pages have none.
  const slashes = [
    ['/showcase/library', '/showcase/library/'], ['/showcase/projects', '/showcase/projects/'],
    ['/showcase/projects/tasks/', '/showcase/projects/tasks'], ['/en/', '/en'], ['/en/components/table/', '/en/components/table'],
  ]
  await each(slashes, async ([from, to]) => {
    const location = async (path) => (await fetch(base + path, { redirect: 'manual' })).headers.get('location')
    const target = await location(from)
    if (!target || new URL(target, base).pathname !== to) errors.push(`${from}: leads to ${target}, expected ${to}`)
    if (await location(to)) errors.push(`${to}: is redirected`)
  })

  const owned = ['llms.txt', 'llms-guides.txt', 'llms-full.txt', 'robots.txt']
  const walk = (name) =>
    fs.statSync(`public/${name}`).isDirectory() ? fs.readdirSync(`public/${name}`).flatMap((child) => walk(`${name}/${child}`)) : [name]
  const files = [...owned.filter((f) => f !== 'robots.txt').flatMap(walk), ...walk('api'), ...walk('en'), 'robots.txt'].map((f) => `/${f}`)
  await each(files, async (file) => {
    const { text, status } = await get(file)
    if (status !== 200) return
    if (file.endsWith('.json')) {
      const visit = (value) => {
        if (typeof value === 'string' && value.startsWith(siteUrl) && !value.includes('{')) link(file, value, file)
        else if (value && typeof value === 'object') Object.values(value).forEach(visit)
      }
      // The registry entry and the example sources hold code, not addresses of this site.
      const data = JSON.parse(text)
      delete data.registry
      delete data.examples
      visit(data)
    } else {
      // Links of the Markdown, outside code. `#x` alone is skipped: in the joined files it has no page of its own.
      const prose = text.replace(/^(\s*>?\s*)```[\s\S]*?^\s*>?\s*```/gm, '').replace(/`[^`\n]*`/g, '')
      for (const match of prose.matchAll(/\]\(([^)\s]+)\)/g)) if (!match[1].startsWith('#')) link(file, match[1], file)
      for (const match of prose.matchAll(/^Sitemap: (\S+)/gm)) link(file, match[1], file)
    }
  })

  /** The page that holds the anchors of a target: a Markdown twin has those of its HTML page. */
  const htmlOf = (pathname) => (pathname.endsWith('.md') ? pathname.replace(/(\/index)?\.md$/, '') : pathname)
  let anchors = 0
  await each(links, async ([from, target, anchor]) => {
    const { status, text } = await get(target)
    if (status !== 200) return errors.push(`${from}: broken link ${target}`)
    if (!anchor) return
    anchors++
    const page = target.endsWith('.md') ? (await get(htmlOf(target))).text : text
    if (!page.includes(`id="${anchor}"`)) errors.push(`${from}: missing anchor ${target}#${anchor}`)
  })

  console.log(`pages ${pages.length}, generated files ${files.length}, links ${links.length}, anchors ${anchors}, fetched ${fetched.size}, errors ${errors.length}`)
  if (errors.length) {
    console.log([...new Set(errors)].slice(0, 40).join('\n'))
    process.exit(1)
  }
}

main()
