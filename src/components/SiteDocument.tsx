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
    children,
}: {
    locale: SiteLocale
    children: React.ReactNode
}) {
    const components = getComponentNav()

    return (
        <html
            lang={locale}
            className={clsx('h-full antialiased', inter.variable, lexend.variable)}
            suppressHydrationWarning
        >
            <body className="flex min-h-full bg-white dark:bg-slate-900">
                <Providers components={components}>
                    <Layout>{children}</Layout>
                </Providers>
            </body>
        </html>
    )
}
