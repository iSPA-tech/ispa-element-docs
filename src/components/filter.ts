import { useSyncExternalStore } from 'react'

/** A choice that several parts of one page share. It lasts until the page is loaded again. */
export function createFilter<T extends string>() {
    let choice: T | 'all' = 'all'
    const listeners = new Set<() => void>()
    const subscribe = (listener: () => void) => {
        listeners.add(listener)
        return () => void listeners.delete(listener)
    }

    return {
        use: () => useSyncExternalStore(subscribe, () => choice, () => 'all' as T | 'all'),
        choose: (value: T | 'all') => {
            choice = value
            listeners.forEach((listener) => listener())
        },
    }
}
