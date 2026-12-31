'use client'

import { Fragment } from 'react'

import { CopyCode } from '@/components/CopyCode'
import { Highlight } from '@/components/highlight'

export function Fence({ children, language }: { children: string; language: string }) {
    const code = children.trimEnd()

    return (
        <div className="relative">
            <Highlight code={code} language={language} theme={{ plain: {}, styles: [] }}>
                {({ className, style, tokens, getTokenProps }) => (
                    <pre tabIndex={0} className={className} style={style}>
                        {/* The space at the end of a long line: scrolled to its end, no text is under the button. */}
                        <code className="inline-block pr-20">
                            {tokens.map((line, lineIndex) => (
                                <Fragment key={lineIndex}>
                                    {line
                                        .filter((token) => !token.empty)
                                        .map((token, tokenIndex) => (
                                            <span key={tokenIndex} {...getTokenProps({ token })} />
                                        ))}
                                    {'\n'}
                                </Fragment>
                            ))}
                        </code>
                    </pre>
                )}
            </Highlight>
            <CopyCode code={code} className="absolute right-2 top-2 bg-slate-800 ring-1 ring-inset ring-white/15 hover:bg-slate-700" />
        </div>
    )
}
