'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { showAllPatterns, usePatternFilter } from '@/components/patterns/PatternFilter'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

export type PatternFramework = 'vue' | 'react' | 'blade'
export type PatternFrameworks = Partial<Record<PatternFramework, { live: boolean; preview: string; components: string[] }>>
export const frameworkNames: Record<PatternFramework, string> = { vue: 'Vue', react: 'React', blade: 'Blade' }

const ui = {
    en: { open: 'Preview and code', notes: 'Read the notes', close: 'Close', textOnly: 'Notes only' },
    vi: { open: 'Xem trước và mã nguồn', notes: 'Đọc ghi chú', close: 'Đóng', textOnly: 'Chỉ có ghi chú' },
    es: { open: 'Vista previa y código', notes: 'Leer las notas', close: 'Cerrar', textOnly: 'Solo notas' },
}

// The preview, the sources and the code that shows them are loaded with the first pattern that a reader opens.
const PatternPanel = dynamic(() => import('./PatternPanel').then((module) => module.PatternPanel), { ssr: false, loading: () => <div className="h-[36rem]" /> })

/** One pattern of the gallery: its title and summary, and the rest when it is opened. */
export function Pattern({
    id,
    title,
    version,
    frameworks,
    without,
    notes,
    children,
}: {
    id: string
    title: string
    version: string
    frameworks: PatternFrameworks
    /** Why there is no version for a framework. */
    without: string[]
    notes: React.ReactNode
    children: React.ReactNode
}) {
    const [open, setOpen] = useState(false)
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')
    const t = ui[locale]
    const names = Object.keys(frameworks) as PatternFramework[]
    const filter = usePatternFilter()

    // A link to a pattern opens it, also when the filter hides it.
    useEffect(() => {
        const follow = () => {
            if (window.location.hash !== `#${id}`) return
            setOpen(true)
            const heading = document.getElementById(id)
            if (!heading?.closest('[hidden]')) return
            showAllPatterns()
            requestAnimationFrame(() => heading.scrollIntoView())
        }
        follow()
        window.addEventListener('hashchange', follow)
        return () => window.removeEventListener('hashchange', follow)
    }, [id])

    return (
        <div hidden={filter !== 'all' && names.length > 0 && !names.includes(filter)} className="border-t border-slate-200 py-4 dark:border-slate-700">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div className="min-w-0 flex-1 basis-80 [&_h3]:mb-0 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-medium [&_p]:mb-0 [&_p]:mt-0.5 [&_p]:text-sm">{children}</div>
                <div className="not-prose flex flex-wrap items-center gap-3" lang={locale}>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                        {names.length ? names.map((name) => frameworkNames[name]).join(', ') : t.textOnly}
                    </span>
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`${id}-panel`}
                        aria-describedby={id}
                        onClick={() => setOpen(!open)}
                        className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        {open ? t.close : names.length ? t.open : t.notes}
                    </button>
                </div>
            </div>
            <div id={`${id}-panel`} hidden={!open} className="mt-4">
                {open && names.length > 0 && <PatternPanel key={filter} first={filter === 'all' ? undefined : filter} id={id} title={title} version={version} frameworks={frameworks} without={without} />}
                <div className={clsx('text-sm [&_h4]:mb-1 [&_h4]:mt-5 [&_h4]:text-sm [&_ul]:my-1', names.length > 0 && 'mt-6')}>{notes}</div>
            </div>
        </div>
    )
}
