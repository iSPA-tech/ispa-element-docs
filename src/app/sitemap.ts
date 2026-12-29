import { type MetadataRoute } from 'next'

import { listSlugs } from '@/lib/content/pages.mjs'
import { siteUrl } from '@/lib/content/site.mjs'
import { siteLocales, withLocale } from '@/lib/site-locale'

export default function sitemap(): MetadataRoute.Sitemap {
    return listSlugs().flatMap((slug) => {
        const url = (locale: (typeof siteLocales)[number]) => siteUrl + withLocale(`/${slug.join('/')}`, locale)
        const languages = Object.fromEntries(siteLocales.map((locale) => [locale, url(locale)]))

        return siteLocales.map((locale) => ({ url: url(locale), alternates: { languages } }))
    })
}
