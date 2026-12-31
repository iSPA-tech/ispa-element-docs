import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { HomePage } from '@/components/home/HomePage'
import { pageAlternates } from '@/lib/content/alternates'
import { siteUrl } from '@/lib/content/site.mjs'
import { socialMetadata } from '@/lib/content/social'
import { getHomeMessages } from '@/lib/home-messages'
import { libraryVersion } from '@/lib/content/home.mjs'
import { links } from '@/lib/links'
import { isSiteLocale, siteLocales } from '@/lib/site-locale'

export const dynamicParams = false

type PageProps = { params: Promise<{ locale: string }> }

export function generateStaticParams() {
    return siteLocales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params

    if (!isSiteLocale(locale)) {
        return {}
    }

    const { title, description } = getHomeMessages(locale).meta

    return {
        title: { absolute: title },
        description,
        alternates: pageAlternates(locale, []),
        ...socialMetadata(locale, [], title, description),
    }
}

/** A route of its own, so that the styles and the script of the live list stay off the documentation pages. */
export default async function Page({ params }: PageProps) {
    const { locale } = await params

    if (!isSiteLocale(locale)) {
        notFound()
    }

    // What the site is about, for search engines. Only facts that the page shows as well.
    const about = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'iSPA Element',
        description: getHomeMessages(locale).meta.description,
        url: `${siteUrl}/${locale}`,
        inLanguage: locale,
        codeRepository: links.repository,
        license: 'https://opensource.org/license/mit',
        programmingLanguage: ['TypeScript', 'PHP'],
        version: libraryVersion(),
        author: { '@type': 'Organization', name: 'iSPA', url: 'https://ispa.tech' },
    }

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about).replace(/</g, '\\u003c') }} />
            <HomePage locale={locale} />
        </>
    )
}
