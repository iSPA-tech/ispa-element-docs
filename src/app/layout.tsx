import { type Metadata } from 'next'

import { siteUrl } from '@/lib/content/site.mjs'

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        template: '%s - iSPA Element',
        default: 'iSPA Element - Component library documentation',
    },
    description:
        'iSPA Element is an open source (MIT) component library for admin interfaces, for Vue, Laravel Blade, React, HTML and more. Documentation for installing, theming and using it.',
}

/** Passes through: the `<html>` element needs the language, which only the layout under `[locale]` knows. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return children
}
