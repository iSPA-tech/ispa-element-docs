'use client'

import { usePathname } from 'next/navigation'

import { createFilter } from '@/components/filter'
import { frameworkNames, type PatternFramework } from '@/components/patterns/Pattern'
import { Segment } from '@/components/Segment'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

type Choice = PatternFramework | 'all'

const ui = {
    en: { label: 'Show patterns for', all: 'All', notes: 'Patterns with notes only are always shown.', english: null },
    vi: {
        label: 'Hiển thị mẫu cho',
        all: 'Tất cả',
        notes: 'Các mục chỉ có ghi chú luôn được hiển thị.',
        english: 'Tên mẫu và phần ghi chú hiện chỉ có tiếng Anh.',
    },
    es: {
        label: 'Mostrar patrones para',
        all: 'Todos',
        notes: 'Los que solo tienen notas se muestran siempre.',
        english: 'Los títulos y las notas de los patrones están por ahora en inglés.',
    },
}

// Not from `frameworkNames`: this file and Pattern.tsx import each other, and that name is not there yet.
const filter = createFilter<PatternFramework>(['vue', 'react', 'blade'])
export const usePatternFilter = filter.use
export const showAllPatterns = () => filter.choose('all')

/** Chooses the framework whose patterns the gallery shows. */
export function PatternFilter() {
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')
    const t = ui[locale]
    const options = [{ value: 'all' as Choice, label: t.all }, ...Object.entries(frameworkNames).map(([value, label]) => ({ value: value as Choice, label }))]

    return (
        <div className="not-prose my-6" lang={locale}>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                <span aria-hidden="true">{t.label}</span>
                <Segment label={t.label} value={usePatternFilter()} onChange={filter.choose} options={options} />
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {t.notes} {t.english}
            </p>
        </div>
    )
}
