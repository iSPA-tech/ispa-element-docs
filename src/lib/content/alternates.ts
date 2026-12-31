import { type Metadata } from 'next'

import { isRealPage } from '@/lib/content/pages.mjs'
import { siteUrl } from '@/lib/content/site.mjs'
import { defaultSiteLocale, siteLocales, type SiteLocale, withLocale } from '@/lib/site-locale'

/** Canonical address, language versions and Markdown twin of a page. The home page has an empty slug. */
export function pageAlternates(locale: SiteLocale, slug: string[]): Metadata['alternates'] {
    const pathname = `/${slug.join('/')}`
    const real = isRealPage(locale, slug)
    const alternates = siteLocales.filter((item) => isRealPage(item, slug))
    // HTML alternates are written only for a page that has a Spanish version; a fallback page has none.
    const languages =
        real && alternates.includes('es')
            ? {
                  ...Object.fromEntries(
                      alternates.map((item) => [item, siteUrl + withLocale(pathname, item)])
                  ),
                  // The page a reader of any other language gets.
                  'x-default': siteUrl + withLocale(pathname, defaultSiteLocale),
              }
            : undefined

    return {
        // A full address, like the alternates: a fallback page names the page whose text it shows.
        canonical: siteUrl + withLocale(pathname, real ? locale : defaultSiteLocale),
        languages,
        // The plain Markdown twin (scripts/build-ai.mjs) is English only.
        types:
            locale === 'en'
                ? { 'text/markdown': `/en/${slug.join('/') || 'index'}.md` }
                : undefined,
    }
}
