import { type SearchOptions } from 'flexsearch'

declare module 'js-yaml'

declare module '@/markdoc/search.mjs' {
  export type Result = {
    url: string
    title: string
    pageTitle?: string
    locale?: 'en' | 'vi'
  }

  export type DocsSearchOptions = SearchOptions & {
    localeScope?: string
  }

  export function search(query: string, options?: DocsSearchOptions): Array<Result>
}

declare module '@/lib/content/pages.mjs' {
  export const locales: string[]
  export const defaultLocale: string
  export function listSlugs(): string[][]
  export function getPage(
    locale: string,
    slug: string[]
  ): { markdown: string; frontmatter: { title?: string; description?: string } } | null
  export function getComponentNav(): Array<{ id: string; title: string; group: string; status: string }>
}
