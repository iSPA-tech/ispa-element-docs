'use client'

import { usePathname } from 'next/navigation'

import { createFilter } from '@/components/filter'
import { type Platform } from '@/components/platform'
import { Segment } from '@/components/Segment'
import { platforms } from '@/lib/content/platforms.mjs'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

const filter = createFilter(Object.keys(platforms) as Platform[])

const ui = {
    en: { label: 'Show components for', all: 'All', none: 'No component of this group.' },
    vi: { label: 'Hiển thị component cho', all: 'Tất cả', none: 'Nhóm này chưa có component nào.' },
    es: { label: 'Mostrar componentes para', all: 'Todos', none: 'Ningún componente de este grupo.' },
}

const useTexts = () => ui[resolveLocaleFromPathname(usePathname() ?? '/').locale]

/** Chooses the platform whose components the lists below show. `counts` has the number for each. */
export function ComponentFilter({ counts }: { counts: Partial<Record<Platform, number>> }) {
    const t = useTexts()
    const names = Object.keys(counts) as Platform[]

    return (
        <div className="not-prose my-6 flex flex-wrap items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
            <span aria-hidden="true">{t.label}</span>
            <Segment
                label={t.label}
                value={filter.use()}
                onChange={filter.choose}
                options={[{ value: 'all' as Platform | 'all', label: t.all }, ...names.map((name) => ({ value: name, label: `${platforms[name].label} ${counts[name]}` }))]}
            />
        </div>
    )
}

/** The components of one group. `on` has the platforms of each row. */
export function ComponentList({ rows, on }: { rows: React.ReactNode[]; on: string[][] }) {
    const t = useTexts()
    const platform = filter.use()
    const shown = rows.filter((_, index) => platform === 'all' || on[index].includes(platform))

    return shown.length ? <ul>{shown}</ul> : <p>{t.none}</p>
}
