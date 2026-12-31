'use client'

import { usePathname } from 'next/navigation'

import { useNavigation } from '@/app/providers'
import { findClosestNavigationLink, findSectionTitleForPath } from '@/lib/navigation'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

export function DocsHeader({ title, titleLang }: { title?: string; titleLang?: string }) {
    const pathname = usePathname()
    const { locale } = resolveLocaleFromPathname(pathname)
    const navigation = useNavigation(locale)
    const link = findClosestNavigationLink(navigation, pathname)
    const section = link ? findSectionTitleForPath(navigation, link.href as string) : null

    if (!title && !section) {
        return null
    }

    return (
        <header className="mb-9 space-y-1">
            {section && (
                <p className="font-display text-sm font-medium text-sky-700 dark:text-sky-400">{section}</p>
            )}
            {title && (
                <h1 lang={titleLang} className="font-display text-3xl tracking-tight text-slate-900 dark:text-white">
                    {title}
                </h1>
            )}
        </header>
    )
}
