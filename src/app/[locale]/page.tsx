import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { HomePage } from '@/components/home/HomePage'
import { pageAlternates } from '@/lib/content/alternates'
import { getHomeMessages } from '@/lib/home-messages'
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

    return { title: { absolute: title }, description, alternates: pageAlternates(locale, []) }
}

/** A route of its own, so that the styles and the script of the live list stay off the documentation pages. */
export default async function Page({ params }: PageProps) {
    const { locale } = await params

    if (!isSiteLocale(locale)) {
        notFound()
    }

    return <HomePage locale={locale} />
}
