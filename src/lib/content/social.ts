import { type Metadata } from 'next'

import { siteUrl } from '@/lib/content/site.mjs'
import { siteLocales, type SiteLocale, withLocale } from '@/lib/site-locale'

// The pages with a picture of their own, made by scripts/social-pictures.mjs. Every other page has the one of the home page.
const pictures: Record<string, string> = {
    'showcase/library': 'library',
    'showcase/projects': 'projects',
    'showcase/courses': 'courses',
    starters: 'starters',
    playground: 'playground',
}

const languageCodes: Record<SiteLocale, string> = { en: 'en_US', vi: 'vi_VN', es: 'es_419' }

/** What a chat or a social network shows for a link to the page. */
export function socialMetadata(locale: SiteLocale, slug: string[], title: string, description?: string): Pick<Metadata, 'openGraph' | 'twitter'> {
    const image = {
        url: `${siteUrl}/social/${pictures[slug.join('/')] ?? 'home'}-${locale}.jpg`,
        width: 1200,
        height: 630,
        alt: title,
    }

    return {
        openGraph: {
            type: 'website',
            siteName: 'iSPA Element',
            title,
            description,
            url: siteUrl + withLocale(`/${slug.join('/')}`, locale),
            locale: languageCodes[locale],
            alternateLocale: siteLocales.filter((item) => item !== locale).map((item) => languageCodes[item]),
            images: [image],
        },
        twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    }
}
