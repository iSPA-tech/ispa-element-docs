import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import clsx from 'clsx'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { getComponentNav } from '@/lib/content/pages.mjs'
import { type SiteLocale } from '@/lib/site-locale'

import '@/styles/tailwind.css'

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
})

// Use local version of Lexend so that we can use OpenType features
const lexend = localFont({
    src: '../fonts/lexend.woff2',
    display: 'swap',
    variable: '--font-lexend',
})

/** The whole HTML document. The language layout and the 404 page render it, so `lang` is right in the served HTML. */
export function SiteDocument({
    locale,
    missing,
    children,
}: {
    locale: SiteLocale
    /** The page for an address that does not exist. */
    missing?: boolean
    children: React.ReactNode
}) {
    const components = getComponentNav()

    return (
        <html
            lang={locale}
            // The header stays on the screen: a heading that a link leads to, and a control that gets the focus, stop below it.
            className={clsx('h-full scroll-pt-20 antialiased sm:scroll-pt-24', inter.variable, lexend.variable)}
            suppressHydrationWarning
        >
            <body className="flex min-h-full bg-white dark:bg-slate-900">
                <Providers components={components} missing={missing}>
                    <Layout>{children}</Layout>
                </Providers>
            </body>
        </html>
    )
}
