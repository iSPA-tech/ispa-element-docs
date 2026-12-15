'use client'

import { createContext, useContext, useMemo } from 'react'
import { ThemeProvider } from 'next-themes'

import { type ComponentNavItem, type Navigation, getNavigation } from '@/lib/navigation'
import { type SiteLocale } from '@/lib/site-locale'

const ComponentNavContext = createContext<ComponentNavItem[]>([])

export function useNavigation(locale: SiteLocale): Navigation[] {
    const components = useContext(ComponentNavContext)
    return useMemo(() => getNavigation(components, locale), [components, locale])
}

export function Providers({
    children,
    components,
}: {
    children: React.ReactNode
    components: ComponentNavItem[]
}) {
    return (
        <ThemeProvider attribute="class" disableTransitionOnChange>
            <ComponentNavContext.Provider value={components}>{children}</ComponentNavContext.Provider>
        </ThemeProvider>
    )
}
