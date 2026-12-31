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

              import { createSearch } from '../lib/search-core.mjs'
              import { otherNames } from '../lib/search-words.mjs'

              export const search = createSearch(FlexSearch, ${JSON.stringify(data)}, otherNames)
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
