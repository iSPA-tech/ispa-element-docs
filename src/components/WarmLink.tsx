'use client'

import { type ComponentProps, useState } from 'react'
import Link from 'next/link'

/**
 * A link that fetches its page when the pointer or the focus reaches it. A plain `Link` does so as soon as it is on
 * the screen, and the menu alone then asks for thirty pages: on a slow line the page itself has to wait for them.
 */
export function WarmLink({ onPointerEnter, onFocus, ...props }: ComponentProps<typeof Link>) {
    const [near, setNear] = useState(false)

    return (
        <Link
            {...props}
            prefetch={near ? null : false}
            onPointerEnter={(event) => {
                setNear(true)
                onPointerEnter?.(event)
            }}
            onFocus={(event) => {
                setNear(true)
                onFocus?.(event)
            }}
        />
    )
}
