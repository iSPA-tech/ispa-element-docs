// The links of the content, as links between files on a disk.
import * as path from 'node:path'

export const siteUrl = 'https://element.ispa.tech'

/** The file of a page in the copy: `en/index.html`, `en/components.html`, `en/components/table.html`. */
export const pageFile = (locale, key) => `${locale}/${key || 'index'}.html`

export function relative(from, to) {
  return path.posix.relative(path.posix.dirname(from), to)
}

/**
 * @param {string} href as written in the content
 * @param {{ from: string, locale: string, known: Set<string>, file?: (locale: string, key: string) => string }} page
 *   `from` is the file that has the link, `known` the pages as `guides/theming`
 * @returns {string} a relative link for a page of the documentation, else the address on the web
 */
export function resolveHref(href, { from, locale, known, file = pageFile }) {
  const inner = href.startsWith(siteUrl) ? href.slice(siteUrl.length) || '/' : href
  if (!inner.startsWith('/') || inner.startsWith('//')) return href
  const [, pathname, suffix = ''] = inner.match(/^([^?#]*)([?#].*)?$/)
  const [, prefix, rest] = pathname.match(/^\/(?:(en|vi|es)(?=\/|$))?\/?(.*)$/)
  // `/showcase/library` is the page about an application, `/showcase/library/` the application itself. And a whole
  // address without a language is a file of the site, such as llms.txt, never a page.
  const application = /^showcase\/[^/]+\/$/.test(rest) && !prefix
  const key = rest.replace(/\/$|\.md$/g, '').replace(/^index$/, '')
  const page = !application && known.has(key) && (inner === href || prefix || !key)
  if (!page) return siteUrl + inner
  const target = file(prefix ?? locale, key)
  const hash = suffix.replace(/^\?[^#]*/, '')
  return hash && target === from ? hash : relative(from, target) + hash
}
