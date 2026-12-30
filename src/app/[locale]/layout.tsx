import { type Metadata } from 'next'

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
            'iSPA Element es una biblioteca de componentes de código abierto (MIT) para interfaces de administración, con adaptadores para Vue y Blade + Alpine. Documentación para instalarla, personalizar su tema y usarla.',
    }
}

export default function LocaleLayout({ children }: LayoutProps) {
    return children
}
