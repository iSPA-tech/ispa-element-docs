import { type Metadata } from 'next'

export const metadata: Metadata = {
    title: {
        template: '%s - iSPA Element',
        default: 'iSPA Element - Component library documentation',
    },
    description:
        'iSPA Element is an open source (MIT) component library for admin interfaces, with Vue and Blade + Alpine adapters. Documentation for installing, theming and using it.',
}

/** Passes through: the `<html>` element needs the language, which only the layout under `[locale]` knows. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return children
}
