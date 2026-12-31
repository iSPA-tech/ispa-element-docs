'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { resolveLocaleFromPathname, withLocale } from '@/lib/site-locale'

const about = { en: 'What {status} means', vi: '{status} nghĩa là gì', es: 'Qué significa {status}' }

const styles: Record<string, string> = {
    stable: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20',
    beta: 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:ring-amber-400/20',
    planned: 'bg-slate-50 text-slate-600 ring-slate-500/20 dark:bg-slate-400/10 dark:text-slate-400 dark:ring-slate-400/20',
}

export function StatusBadge({ value, group }: { value: string; group?: string }) {
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')

    return (
        <p className="not-prose flex flex-wrap items-center gap-2 text-sm">
            <span
                className={clsx(
                    'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset',
                    styles[value] ?? styles.planned
                )}
            >
                {value}
            </span>
            {group && <span className="text-slate-600 dark:text-slate-400">{group}</span>}
            <Link
                href={withLocale('/support', locale)}
                prefetch={false}
                lang={locale}
                className="rounded-sm text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:decoration-sky-400/40"
            >
                {about[locale].replace('{status}', value)}
            </Link>
        </p>
    )
}
