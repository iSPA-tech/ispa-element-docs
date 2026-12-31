import { WarmLink as Link } from '@/components/WarmLink'

import { Logo } from '@/components/Logo'
import { fill, type HomeMessages } from '@/lib/home-messages'
import { links } from '@/lib/links'
import { localizeContentHref, type SiteLocale } from '@/lib/site-locale'

export function Footer({
    locale,
    t,
    version,
}: {
    locale: SiteLocale
    t: HomeMessages['footer']
    version: string
}) {
    const columns = [
        {
            title: t.start,
            items: [
                [t.packages, '/getting-started/packages'],
                [t.components, '/components'],
                [t.patterns, '/patterns'],
                [t.playground, '/playground'],
                [t.showcase, '/showcase'],
                [t.starters, '/starters'],
            ],
        },
        {
            title: t.learn,
            items: [
                [t.theming, '/guides/theming'],
                [t.accessibility, '/guides/accessibility'],
                [t.upgrading, '/guides/upgrading'],
                [t.troubleshooting, '/guides/troubleshooting'],
                [t.agents, '/guides/ai-agents'],
            ],
        },
        {
            title: t.project,
            items: [
                ['GitHub', links.repository],
                [t.releases, links.releases],
                [t.support, '/support'],
                [t.license, links.license],
                [t.credits, '/credits'],
            ],
        },
    ]

    return (
        <footer className="border-t border-slate-200 dark:border-slate-800">
            <nav
                aria-label={t.label}
                className="mx-auto grid w-full max-w-8xl grid-cols-2 gap-x-8 gap-y-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr_1fr] lg:px-8 xl:px-12"
            >
                <div className="max-md:col-span-2">
                    <Logo />
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                        {fill(t.version, { version })}
                    </p>
                </div>
                {columns.map(({ title, items }) => (
                    <div key={title}>
                        <h2 className="text-sm font-semibold leading-6 text-slate-900 dark:text-white">
                            {title}
                        </h2>
                        <ul role="list" className="mt-3 space-y-1">
                            {items.map(([label, href]) => (
                                <li key={href}>
                                    <Link
                                        href={localizeContentHref(href, locale)}
                                        className="inline-block rounded-sm py-0.5 text-sm leading-6 text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-400 dark:hover:text-white dark:focus-visible:outline-sky-400"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
        </footer>
    )
}
