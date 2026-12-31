import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SiteDocument } from '@/components/SiteDocument'
import { isSiteLocale } from '@/lib/site-locale'

type LayoutProps = {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}

// The root layout has the English site metadata; Spanish replaces it here.
export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
    const { locale } = await params

    if (locale !== 'es') {
        return {}
    }

    return {
        title: {
            template: '%s - iSPA Element',
            default: 'iSPA Element - Documentación de la biblioteca de componentes',
        },
        description:
            'iSPA Element es una biblioteca de componentes de código abierto (MIT) para interfaces de administración, para Vue, Laravel Blade, React, HTML y otros. Documentación para instalarla, personalizar su tema y usarla.',
    }
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
    const { locale } = await params

    if (!isSiteLocale(locale)) {
        notFound()
    }

    return <SiteDocument locale={locale}>{children}</SiteDocument>
}
