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
        <div className={clsx('relative', className)}>
            <label htmlFor="site-language" className="sr-only">
                {messages.languageLabel}
            </label>
            <select
                id="site-language"
                value={selectedLocale}
                onChange={(event) => {
                    router.push(withLocale(strippedPathname, event.target.value as SiteLocale))
                }}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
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
