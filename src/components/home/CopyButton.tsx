'use client'

import { useEffect, useState } from 'react'

/** Copies a command. Without a script there is nothing to press, so it appears only when the script runs. */
export function CopyButton({
    text,
    label,
    copiedLabel,
}: {
    text: string
    label: string
    copiedLabel: string
}) {
    const [ready, setReady] = useState(false)
    const [copied, setCopied] = useState(false)

    useEffect(() => setReady(Boolean(navigator.clipboard)), [])
    useEffect(() => {
        if (!copied) return
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    return (
        <button
            type="button"
            onClick={() =>
                navigator.clipboard.writeText(text).then(
                    () => setCopied(true),
                    () => setCopied(false)
                )
            }
            className={`${ready ? '' : 'invisible '}flex-none rounded-md px-2.5 py-1 text-xs font-medium text-slate-300 ring-1 ring-inset ring-white/20 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400`}
        >
            <span aria-live="polite">{copied ? copiedLabel : label}</span>
        </button>
    )
}
