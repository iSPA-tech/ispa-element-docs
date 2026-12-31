'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { resolveLocaleFromPathname } from '@/lib/site-locale'

const ui = {
    en: { label: 'Copy code', copy: 'Copy', copied: 'Copied', failed: 'Select the code and copy it' },
    vi: { label: 'Sao chép mã', copy: 'Sao chép', copied: 'Đã sao chép', failed: 'Hãy chọn đoạn mã rồi sao chép' },
    es: { label: 'Copiar código', copy: 'Copiar', copied: 'Copiado', failed: 'Selecciona el código y cópialo' },
}

/** The button that copies a piece of code. */
export function CopyCode({ code, className }: { code: string; className?: string }) {
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')
    const t = ui[locale]
    const [state, setState] = useState<'copy' | 'copied' | 'failed'>('copy')

    // The button speaks of the code that is shown now.
    useEffect(() => setState('copy'), [code])
    useEffect(() => {
        if (state === 'copy') return
        const timer = setTimeout(() => setState('copy'), 2500)
        return () => clearTimeout(timer)
    }, [state])

    async function copy() {
        try {
            await navigator.clipboard.writeText(code)
            setState('copied')
        } catch {
            setState('failed')
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={copy}
                aria-label={state === 'copy' ? t.label : undefined}
                className={clsx(
                    'shrink-0 rounded-md px-2.5 py-1.5 font-sans text-xs font-medium text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
                    className
                )}
            >
                {t[state]}
            </button>
            <span role="status" className="sr-only">
                {state === 'copy' ? '' : t[state]}
            </span>
        </>
    )
}
