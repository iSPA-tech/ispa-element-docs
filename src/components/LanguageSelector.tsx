'use client'

import { useRouter } from 'next/navigation'
import clsx from 'clsx'

import { useAddress } from '@/app/providers'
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
    const pathname = useAddress()
    const router = useRouter()
    const { locale, pathname: strippedPathname } = resolveLocaleFromPathname(pathname)
    const messages = getLocaleMessages(locale)
    const selectedLocale = locale ?? defaultSiteLocale

    return (
        <div className={clsx('relative rounded-xl has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky-500', className)}>
            <label htmlFor="site-language" className="sr-only">
                {messages.languageLabel}
            </label>
            {/* The header has room for the code only. The list of the browser, with the whole names, lies over it. */}
            <span aria-hidden="true" className="pointer-events-none flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 text-sm font-medium uppercase text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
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
                className="absolute inset-0 h-full w-full cursor-pointer text-sm text-slate-700 opacity-0 dark:bg-slate-800 dark:text-slate-200"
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
