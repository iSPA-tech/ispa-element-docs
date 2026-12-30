import { type MetadataRoute } from 'next'

import { isRealPage, listSlugs } from '@/lib/content/pages.mjs'
import { siteUrl } from '@/lib/content/site.mjs'
import { siteLocales, withLocale } from '@/lib/site-locale'

export default function sitemap(): MetadataRoute.Sitemap {
    return listSlugs().flatMap((slug) => {
        const url = (locale: (typeof siteLocales)[number]) => siteUrl + withLocale(`/${slug.join('/')}`, locale)
        const locales = siteLocales.filter((locale) => isRealPage(locale, slug))
        const languages = Object.fromEntries(locales.map((locale) => [locale, url(locale)]))

        return locales.map((locale) => ({ url: url(locale), alternates: { languages } }))
    })
}
