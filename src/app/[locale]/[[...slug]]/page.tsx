import * as React from 'react'
import Markdoc from '@markdoc/markdoc'
import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getPage, listSlugs } from '@/lib/content/pages.mjs'
import { isSiteLocale, siteLocales, withLocale } from '@/lib/site-locale'
import nodes from '@/markdoc/nodes'
import tags from '@/markdoc/tags'

export const dynamicParams = false

type PageProps = {
    params: Promise<{
        locale: string
        slug?: string[]
    }>
}

export function generateStaticParams() {
    const slugs = listSlugs()

    return siteLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, slug = [] } = await params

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
        alternates: {
            canonical: withLocale(`/${slug.join('/')}`, locale),
            // The plain Markdown twin (scripts/build-ai.mjs) is English only.
            types: locale === 'en' ? { 'text/markdown': `/en/${slug.join('/') || 'index'}.md` } : undefined,
        },
    }
}

export default async function Page({ params }: PageProps) {
    const { locale, slug = [] } = await params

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
        },
    } as any)

    return Markdoc.renderers.react(content, React)
}
