import * as React from 'react'
import Markdoc from '@markdoc/markdoc'
import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { pageAlternates } from '@/lib/content/alternates'
import { getPage, isRealPage, listSlugs } from '@/lib/content/pages.mjs'
import { socialMetadata } from '@/lib/content/social'
import { defaultSiteLocale, isSiteLocale, siteLocales } from '@/lib/site-locale'
import nodes from '@/markdoc/nodes'
import tags from '@/markdoc/tags'

export const dynamicParams = false

type PageProps = {
    params: Promise<{
        locale: string
        slug: string[]
    }>
}

export function generateStaticParams() {
    // The home page is a route of its own.
    const slugs = listSlugs().filter((slug) => slug.length)

    return siteLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, slug } = await params

    if (!isSiteLocale(locale)) {
        return {}
    }

    const page = getPage(locale, slug)

    if (!page) {
        return {}
    }

    return {
        title: page.frontmatter.title,
        description: page.frontmatter.description,
        alternates: pageAlternates(locale, slug),
        ...socialMetadata(locale, slug, page.frontmatter.title ?? '', page.frontmatter.description ?? ''),
    }
}

export default async function Page({ params }: PageProps) {
    const { locale, slug } = await params

    if (!isSiteLocale(locale)) {
        notFound()
    }

    const page = getPage(locale, slug)

    if (!page) {
        notFound()
    }

    const ast = Markdoc.parse(page.markdown)
    const content = Markdoc.transform(ast as any, {
        nodes,
        tags,
        variables: {
            locale,
            // An English fallback body is marked as such.
            ...(!isRealPage(locale, slug) && { contentLang: defaultSiteLocale }),
        },
    } as any)

    return Markdoc.renderers.react(content, React)
}
