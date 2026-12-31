'use client'

import { WarmLink as Link } from '@/components/WarmLink'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { useNavigation } from '@/app/providers'
import { type Navigation, flattenNavigationLinks } from '@/lib/navigation'
import { getLocaleMessages, resolveLocaleFromPathname } from '@/lib/site-locale'
import React from 'react'

function ArrowIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
            <path d="m9.182 13.423-1.17-1.16 3.505-3.505H3V7.065h8.517l-3.506-3.5L9.181 2.4l5.512 5.511-5.511 5.512Z" />
        </svg>
    )
}

function PageLink({
    title,
    href,
    dir = 'next',
    label,
    ...props
}: Omit<React.ComponentPropsWithoutRef<'div'>, 'dir' | 'title'> & {
    title: string
    href: string
    dir?: 'previous' | 'next'
    label: string
}) {
    return (
        <div {...props}>
            <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">{label}</dt>
            <dd className="mt-1">
                <Link
                    href={href}
                    className={clsx(
                        'flex items-center gap-x-1 text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300',
                        dir === 'previous' && 'flex-row-reverse'
                    )}
                >
                    {title}
                    <ArrowIcon
                        className={clsx(
                            'h-4 w-4 flex-none fill-current',
                            dir === 'previous' && '-scale-x-100'
                        )}
                    />
                </Link>
            </dd>
        </div>
    )
}

export function PrevNextLinks() {
    const pathname = usePathname()
    const { locale } = resolveLocaleFromPathname(pathname)
    const messages = getLocaleMessages(locale)
    const navigation = useNavigation(locale)
    const allLinks: Navigation[] = flattenNavigationLinks(
        navigation.flatMap((section) => section.links ?? [])
    )

    // Find the current link in the flat list of all links
    const currentLinkIndex = allLinks.findIndex((link) => link.href === pathname)

    // Determine previous and next links
    const previousPage = currentLinkIndex > 0 ? allLinks[currentLinkIndex - 1] : null
    const nextPage = currentLinkIndex < allLinks.length - 1 ? allLinks[currentLinkIndex + 1] : null

    // Return early if no previous or next link is found
    if (!nextPage && !previousPage) {
        return null
    }

    return (
        <dl className="mt-12 flex border-t border-slate-200 pt-6 dark:border-slate-800">
            {previousPage && (
                <PageLink
                    dir="previous"
                    href={previousPage.href as string}
                    title={previousPage.title}
                    label={messages.previousPageLabel}
                />
            )}
            {nextPage && (
                <PageLink
                    className="ml-auto text-right"
                    href={nextPage.href as string}
                    title={nextPage.title}
                    label={messages.nextPageLabel}
                />
            )}
        </dl>
    )
}
