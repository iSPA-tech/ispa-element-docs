'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { Highlight } from '@/components/highlight'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

const ui = {
    en: { copy: 'Copy code', copied: 'Copied', failed: 'Select the code and copy it' },
    vi: { copy: 'Sao chép mã', copied: 'Đã sao chép', failed: 'Hãy chọn đoạn mã rồi sao chép' },
    es: { copy: 'Copiar código', copied: 'Copiado', failed: 'Selecciona el código y cópialo' },
}

/** A source with its name and a button that copies it. */
export function CodeBlock({ title, code, language, className }: { title: string; code: string; language: string; className?: string }) {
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
        <div className={clsx('min-w-0 overflow-hidden rounded-xl bg-slate-900 dark:bg-slate-800/60 dark:ring-1 dark:ring-inset dark:ring-slate-300/10', className)}>
            <div className="flex items-center justify-between gap-3 border-b border-slate-700/60 py-1.5 pl-4 pr-2">
                <span className="truncate font-mono text-xs text-slate-300">{title}</span>
                <button
                    type="button"
                    onClick={copy}
                    className="shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                    {t[state]}
                </button>
                <span role="status" className="sr-only">
                    {state === 'copy' ? '' : t[state]}
                </span>
            </div>
            <Highlight code={code.trimEnd()} language={language} theme={{ plain: {}, styles: [] }}>
                {({ className: names, style, tokens, getTokenProps }) => (
                    <pre
                        tabIndex={0}
                        role="region"
                        aria-label={title}
                        className={clsx(names, 'm-0 max-h-[28rem] overflow-auto p-4 text-sm leading-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-500')}
                        style={style}
                    >
                        <code>
                            {tokens.map((line, lineIndex) => (
                                <span key={lineIndex}>
                                    {line
                                        .filter((token) => !token.empty)
                                        .map((token, tokenIndex) => (
                                            <span key={tokenIndex} {...getTokenProps({ token })} />
                                        ))}
                                    {'\n'}
                                </span>
                            ))}
                        </code>
                    </pre>
                )}
            </Highlight>
        </div>
    )
}
