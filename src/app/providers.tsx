'use client'

import { createContext, useContext, useMemo, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { ThemeProvider } from 'next-themes'

import { type ComponentNavItem, type Navigation, getNavigation } from '@/lib/navigation'
import { type SiteLocale } from '@/lib/site-locale'

const ComponentNavContext = createContext<ComponentNavItem[]>([])

export function useNavigation(locale: SiteLocale): Navigation[] {
    const components = useContext(ComponentNavContext)
    return useMemo(() => getNavigation(components, locale), [components, locale])
}

const MissingPageContext = createContext(false)
const never = () => () => {}

/**
 * The address that the header, the menus and the search read their language from. One file answers every missing address, so
 * its HTML is in the default language; there, the real address counts only after React has taken over that HTML.
 */
export function useAddress() {
    const pathname = usePathname()
    const missing = useContext(MissingPageContext)
    const taken = useSyncExternalStore(never, () => true, () => false)
    return missing && !taken ? '/404' : pathname
}

export function Providers({
    children,
    components,
    missing = false,
}: {
    children: React.ReactNode
    components: ComponentNavItem[]
    missing?: boolean
}) {
    return (
        <ThemeProvider attribute="class" disableTransitionOnChange>
            <ComponentNavContext.Provider value={components}>
                <MissingPageContext.Provider value={missing}>{children}</MissingPageContext.Provider>
            </ComponentNavContext.Provider>
        </ThemeProvider>
    )
}
