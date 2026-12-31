'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { getLocaleMessages, resolveLocaleFromPathname, withLocale } from '@/lib/site-locale'

export function NotFoundMessage() {
    // One file answers every missing address, so its HTML is in the default language.
    // The language of the address is read after React has taken over that HTML.
    const address = usePathname()
    const [pathname, setPathname] = useState('/')
    useEffect(() => setPathname(address ?? '/'), [address])
    const { locale } = resolveLocaleFromPathname(pathname)
    const messages = getLocaleMessages(locale)

    return (
        <div
            lang={locale}
            className="min-w-0 max-w-2xl flex-auto px-4 py-16 lg:max-w-none lg:pl-8 lg:pr-0 xl:px-16"
        >
            <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-display text-sm font-medium text-slate-900 dark:text-white">
                    404
                </p>
                <h1 className="mt-3 font-display text-3xl tracking-tight text-slate-900 dark:text-white">
                    {messages.notFoundTitle}
                </h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {messages.notFoundDescription}
                </p>
                <Link
                    href={withLocale('/', locale)}
                    className="mt-8 text-sm font-medium text-slate-900 dark:text-white"
                >
                    {messages.notFoundBackLabel}
                </Link>
            </div>
        </div>
    )
}
