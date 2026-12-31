import { useSyncExternalStore } from 'react'

/** A choice that several parts of one page share. It is in the address as `?for=`, so Back and a link bring it again. */
export function createFilter<T extends string>(known: readonly T[]) {
    const listeners = new Set<() => void>()
    const read = () => {
        const value = new URLSearchParams(window.location.search).get('for')
        return known.find((name) => name === value) ?? 'all'
    }
    const subscribe = (listener: () => void) => {
        listeners.add(listener)
        window.addEventListener('popstate', listener)
        return () => {
            listeners.delete(listener)
            window.removeEventListener('popstate', listener)
        }
    }

    return {
        use: () => useSyncExternalStore<T | 'all'>(subscribe, read, () => 'all'),
        choose: (value: T | 'all') => {
            const url = new URL(window.location.href)
            if (value === 'all') url.searchParams.delete('for')
            else url.searchParams.set('for', value)
            window.history.replaceState(null, '', url)
            listeners.forEach((listener) => listener())
        },
    }
}
