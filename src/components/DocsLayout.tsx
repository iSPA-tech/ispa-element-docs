import { type Node } from '@markdoc/markdoc'

import { DocsHeader } from '@/components/DocsHeader'
import { PrevNextLinks } from '@/components/PrevNextLinks'
import { Prose } from '@/components/Prose'
import { TableOfContents } from '@/components/TableOfContents'
import { TranslationNote } from '@/components/TranslationNote'
import { collectSections } from '@/lib/sections'
import { type SiteLocale } from '@/lib/site-locale'

export function DocsLayout({
    children,
    frontmatter: { title, wide },
    nodes,
    locale,
    contentLang,
}: {
    children: React.ReactNode
    /** `wide` gives the column of the table of contents to the page. */
    frontmatter: { title?: string; wide?: boolean }
    nodes: Array<Node>
    locale?: SiteLocale
    /** Language of the text when the page has no translation in the reader's language. */
    contentLang?: string
}) {

    return (
        <>
            <main className="min-w-0 max-w-2xl flex-auto px-4 py-16 lg:max-w-none lg:pl-8 lg:pr-0 xl:px-16">
                <article className={'main-content'}>
                    <DocsHeader title={title} titleLang={contentLang} />
                    <Prose lang={contentLang}>{children}</Prose>
                </article>
                <PrevNextLinks />
                {locale && !contentLang && <TranslationNote locale={locale} />}
            </main>
            {!wide && <TableOfContents tableOfContents={collectSections(nodes)} contentLang={contentLang} />}
        </>
    )
}
