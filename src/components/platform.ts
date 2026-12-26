'use client'

import { useSyncExternalStore } from 'react'

// Which platform the examples show. One choice for the whole site, kept in the browser of the reader.
export type Platform = 'vue' | 'blade' | 'react' | 'html' | 'astro' | 'svelte' | 'react-native' | 'flutter'

const key = 'element-platform'
const listeners = new Set<() => void>()
let chosen: string | null | undefined

function read() {
    if (chosen === undefined) {
        try {
            chosen = localStorage.getItem(key)
        } catch {
            chosen = null
        }
    }
    return chosen
}

function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function choosePlatform(platform: Platform) {
    chosen = platform
    try {
        localStorage.setItem(key, platform)
    } catch {
        // Without storage the choice lasts until the page is loaded again.
    }
    listeners.forEach((listener) => listener())
}

/** The chosen platform, or the first one of the component when it does not have that one. */
export function usePlatform(available: Platform[]): Platform {
    const platform = useSyncExternalStore(subscribe, read, () => null) as Platform | null
    return platform && available.includes(platform) ? platform : available[0]
}
