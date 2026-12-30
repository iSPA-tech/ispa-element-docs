import * as React from 'react'
import Markdoc from '@markdoc/markdoc'
import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getPage, isRealPage, listSlugs } from '@/lib/content/pages.mjs'
import { siteUrl } from '@/lib/content/site.mjs'
import { defaultSiteLocale, isSiteLocale, siteLocales, withLocale } from '@/lib/site-locale'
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

    const pathname = `/${slug.join('/')}`
    const real = isRealPage(locale, slug)
    const alternates = siteLocales.filter((item) => isRealPage(item, slug))
    // HTML alternates are written only for a page that has a Spanish version; a fallback page has none.
    const languages =
        real && alternates.includes('es')
            ? {
                  ...Object.fromEntries(alternates.map((item) => [item, siteUrl + withLocale(pathname, item)])),
                  // The page a reader of any other language gets.
                  'x-default': siteUrl + withLocale(pathname, defaultSiteLocale),
              }
            : undefined

    return {
        title: page.frontmatter.title,
        description: page.frontmatter.description,
        alternates: {
            // A full address, like the alternates: a fallback page names the page whose text it shows.
            canonical: siteUrl + withLocale(pathname, real ? locale : defaultSiteLocale),
            languages,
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
            // An English fallback body is marked as such.
            ...(!isRealPage(locale, slug) && { contentLang: defaultSiteLocale }),
        },
    } as any)

    return Markdoc.renderers.react(content, React)
}
