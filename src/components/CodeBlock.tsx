'use client'

import clsx from 'clsx'

import { CopyCode } from '@/components/CopyCode'
import { Highlight } from '@/components/highlight'

/** A source with its name and a button that copies it. */
export function CodeBlock({ title, code, language, className }: { title: string; code: string; language: string; className?: string }) {
    return (
        <div className={clsx('min-w-0 overflow-hidden rounded-xl bg-slate-900 dark:bg-slate-800/60 dark:ring-1 dark:ring-inset dark:ring-slate-300/10', className)}>
            <div className="flex items-center justify-between gap-3 border-b border-slate-700/60 py-1.5 pl-4 pr-2">
                <span className="truncate font-mono text-xs text-slate-300">{title}</span>
                <CopyCode code={code} className="hover:bg-slate-700/60" />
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
