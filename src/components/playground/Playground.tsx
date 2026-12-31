'use client'

import dynamic from 'next/dynamic'

// Every page of the documentation shares one route, so the panel is loaded only where it is shown. It reads the address, which a
// server does not have while it builds the page.
export const Playground = dynamic(() => import('./Panel').then((module) => module.Panel), {
    ssr: false,
    loading: () => <div className="not-prose my-6 h-[44rem] rounded-xl border border-slate-200 dark:border-slate-700" />,
})
