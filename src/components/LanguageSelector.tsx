'use client'

import { usePathname, useRouter } from 'next/navigation'
import clsx from 'clsx'

import {
    defaultSiteLocale,
    getLocaleMessages,
    resolveLocaleFromPathname,
    siteLocales,
    type SiteLocale,
    withLocale,
} from '@/lib/site-locale'

const localeLabels = {
    en: 'English',
    vi: 'Tiếng Việt',
    es: 'Español',
}

export function LanguageSelector({ className }: { className?: string }) {
    const pathname = usePathname()
    const router = useRouter()
    const { locale, pathname: strippedPathname } = resolveLocaleFromPathname(pathname)
    const messages = getLocaleMessages(locale)
    const selectedLocale = locale ?? defaultSiteLocale

    return (
        <div className={clsx('relative rounded-xl max-sm:has-[:focus-visible]:ring-2 max-sm:has-[:focus-visible]:ring-sky-500', className)}>
            <label htmlFor="site-language" className="sr-only">
                {messages.languageLabel}
            </label>
            {/* A phone has room for the code only. The list of the browser, with the whole names, lies over it. */}
            <span aria-hidden="true" className="pointer-events-none flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 text-sm font-medium uppercase text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:hidden">
                {selectedLocale}
                <svg viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3 4.5 3 3 3-3" />
                </svg>
            </span>
            <select
                id="site-language"
                value={selectedLocale}
                onChange={(event) => {
                    router.push(withLocale(strippedPathname, event.target.value as SiteLocale))
                }}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 max-sm:absolute max-sm:inset-0 max-sm:h-full max-sm:w-full max-sm:cursor-pointer max-sm:opacity-0 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
                {siteLocales.map((item) => (
                    <option key={item} value={item}>
                        {localeLabels[item]}
                    </option>
                ))}
            </select>
        </div>
    )
}
