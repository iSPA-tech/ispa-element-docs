import Markdoc from '@markdoc/markdoc'
import { slugifyWithCounter } from '@sindresorhus/slugify'
import { createLoader } from 'simple-functional-loader'
import * as path from 'path'
import * as url from 'url'

import { getPage, isRealPage, listSlugs, locales } from '../lib/content/pages.mjs'

const __filename = url.fileURLToPath(import.meta.url)
const slugify = slugifyWithCounter()

function toString(node) {
  let str =
    node.type === 'text' && typeof node.attributes?.content === 'string'
      ? node.attributes.content
      : ''
  if ('children' in node) {
    for (let child of node.children) {
      str += toString(child)
    }
  }
  return str
}

function extractSections(node, sections, isRoot = true) {
  if (isRoot) {
    slugify.reset()
  }
  if (node.type === 'heading' || node.type === 'paragraph') {
    let content = toString(node).trim()
    if (node.type === 'heading' && node.attributes.level <= 2) {
      let hash = node.attributes?.id ?? slugify(content)
      sections.push([content, hash, []])
    } else {
      sections.at(-1)[2].push(content)
    }
  } else if ('children' in node) {
    for (let child of node.children) {
      extractSections(child, sections, false)
    }
  }
}

export default function withSearch(nextConfig = {}) {
  return Object.assign({}, nextConfig, {
    webpack(config, options) {
      config.module.rules.push({
        test: __filename,
        use: [
          createLoader(function () {
            // The index covers the guides and the pages generated from the contracts, so a change to either one
            // must rebuild it.
            this.addContextDependency(path.resolve('./src/content'))
            this.addContextDependency(path.resolve('./src/generated'))

            let slugs = listSlugs()
            let data = locales.flatMap((locale) =>
              slugs.flatMap((slug) => {
                if (!isRealPage(locale, slug)) return []
                let page = getPage(locale, slug)
                if (!page) return []
                let ast = Markdoc.parse(page.markdown)
                let sections = [[page.frontmatter.title, null, []]]
                extractSections(ast, sections)
                let suffix = slug.length ? `/${slug.join('/')}` : ''
                return [{ url: `/${locale}${suffix}`, locale, sections }]
              })
            )

            // When this file is imported within the application
            // the following module is loaded:
            return `
              import FlexSearch from 'flexsearch'

              let sectionIndex = new FlexSearch.Document({
                tokenize: 'full',
                document: {
                  id: 'url',
                  index: 'content',
                  store: ['title', 'pageTitle', 'locale'],
                },
                context: {
                  resolution: 9,
                  depth: 2,
                  bidirectional: true
                }
              })

              let data = ${JSON.stringify(data)}

              for (let { url, sections, locale } of data) {
                for (let [title, hash, content] of sections) {
                  sectionIndex.add({
                    url: url + (hash ? ('#' + hash) : ''),
                    title,
                    content: [title, ...content].join('\\n'),
                    pageTitle: hash ? sections[0][0] : undefined,
                    locale,
                  })
                }
              }

              export function search(query, options = {}) {
                let { localeScope, ...searchOptions } = options
                let result = sectionIndex.search(query, {
                  ...searchOptions,
                  enrich: true,
                })
                if (result.length === 0) {
                  return []
                }
                let items = result[0].result.map((item) => ({
                  url: item.id,
                  title: item.doc.title,
                  pageTitle: item.doc.pageTitle,
                  locale: item.doc.locale,
                }))

                if (typeof localeScope === 'string') {
                  items = items.filter((item) => item.locale === localeScope)
                }

                return items
              }
            `
          }),
        ],
      })

      if (typeof nextConfig.webpack === 'function') {
        return nextConfig.webpack(config, options)
      }

      return config
    },
  })
}
