export type SiteLocale = 'en' | 'vi' | 'es'

export type LocaleMessages = {
    languageLabel: string
    searchPlaceholder: string
    noResultsLabel: string
    nextPageLabel: string
    previousPageLabel: string
    tableOfContentsLabel: string
    themeLabel: string
    themeLightLabel: string
    themeDarkLabel: string
    themeSystemLabel: string
    heroDescription: string
    heroPrimaryActionLabel: string
    heroSecondaryActionLabel: string
    notFoundTitle: string
    notFoundDescription: string
    notFoundBackLabel: string
    homeAriaLabel: string
    githubAriaLabel: string
    openNavigationLabel: string
    closeNavigationLabel: string
}

export const siteLocales: SiteLocale[] = ['en', 'vi', 'es']

// English first: the Vietnamese and Spanish pages fall back to the English content until they are translated.
export const defaultSiteLocale: SiteLocale = 'en'

/** Shown under the pages of a language that was translated and reviewed by AI agents. No person reviewed the text. */
export const translationNotes: Partial<
    Record<SiteLocale, { text: string; linkLabel: string; href: string }>
> = {
    es: {
        text: 'Esta página se ha traducido con inteligencia artificial y se ha revisado de forma automática. Si encuentras algún error,',
        linkLabel: 'puedes informarnos en GitHub',
        href: 'https://github.com/iSPA-tech/ispa-element-docs/issues',
    },
}

const siteLocaleSet = new Set(siteLocales)

// Sidebar titles that differ per language. A title that is not listed here is shown as written.
const navigationTitleMap: Record<string, Record<SiteLocale, string>> = {
    Introduction: { en: 'Introduction', vi: 'Giới thiệu', es: 'Introducción' },
    Overview: { en: 'Overview', vi: 'Tổng quan', es: 'Descripción general' },
    'Choose a package': { en: 'Choose a package', vi: 'Chọn package', es: 'Elige un paquete' },
    'Getting started': { en: 'Getting started', vi: 'Bắt đầu', es: 'Primeros pasos' },
    'React and Next.js': { en: 'React and Next.js', vi: 'React và Next.js', es: 'React y Next.js' },
    'Plain HTML': { en: 'Plain HTML', vi: 'HTML thuần', es: 'HTML puro' },
    'Svelte and SvelteKit': { en: 'Svelte and SvelteKit', vi: 'Svelte và SvelteKit', es: 'Svelte y SvelteKit' },
    'Compiled CSS': { en: 'Compiled CSS', vi: 'CSS dựng sẵn', es: 'CSS compilado' },
    'Tokens only': { en: 'Tokens only', vi: 'Chỉ dùng token', es: 'Solo tokens' },
    Guides: { en: 'Guides', vi: 'Hướng dẫn', es: 'Guías' },
    Theming: { en: 'Theming', vi: 'Theming', es: 'Temas' },
    'Expressive layer': { en: 'Expressive layer', vi: 'Lớp expressive', es: 'Capa expresiva' },
    'Accessibility and motion': { en: 'Accessibility and motion', vi: 'Khả năng truy cập và chuyển động', es: 'Accesibilidad y movimiento' },
    'Server errors in a Vue form': { en: 'Server errors in a Vue form', vi: 'Lỗi từ server trong form Vue', es: 'Errores del servidor en un formulario de Vue' },
    'Check prop names in Vue': { en: 'Check prop names in Vue', vi: 'Kiểm tra tên prop trong Vue', es: 'Comprueba los nombres de props en Vue' },
    'Check Blade views': { en: 'Check Blade views', vi: 'Kiểm tra view Blade', es: 'Comprueba las vistas Blade' },
    'Tell Codex when to use the skill': {
        en: 'Tell Codex when to use the skill',
        vi: 'Hướng dẫn Codex khi nào cần dùng skill',
        es: 'Indica a Codex cuándo usar la skill',
    },
    Troubleshooting: { en: 'Troubleshooting', vi: 'Xử lý sự cố', es: 'Solución de problemas' },
    Upgrading: { en: 'Upgrading', vi: 'Nâng cấp', es: 'Actualización' },
    'Using iSPA Element with AI agents': {
        en: 'Using iSPA Element with AI agents',
        vi: 'Sử dụng iSPA Element với AI Agent',
        es: 'Usar iSPA Element con agentes de IA',
    },
    Credits: { en: 'Credits', vi: 'Ghi công', es: 'Créditos' },
    'All components': { en: 'All components', vi: 'Tất cả component', es: 'Todos los componentes' },
    'Components · Overview': { en: 'Components · Overview', vi: 'Component · Tổng quan', es: 'Componentes · Descripción general' },
    'Components · General': { en: 'Components · General', vi: 'Component · Chung', es: 'Componentes · General' },
    'Components · Layout': { en: 'Components · Layout', vi: 'Component · Bố cục', es: 'Componentes · Disposición' },
    'Components · Navigation': { en: 'Components · Navigation', vi: 'Component · Điều hướng', es: 'Componentes · Navegación' },
    'Components · Data entry': { en: 'Components · Data entry', vi: 'Component · Nhập liệu', es: 'Componentes · Entrada de datos' },
    'Components · Data display': { en: 'Components · Data display', vi: 'Component · Hiển thị dữ liệu', es: 'Componentes · Visualización de datos' },
    'Components · Feedback': { en: 'Components · Feedback', vi: 'Component · Phản hồi', es: 'Componentes · Retroalimentación' },
    'Components · Marketing': { en: 'Components · Marketing', vi: 'Component · Trang giới thiệu', es: 'Componentes · Marketing' },
    'Components · Other': { en: 'Components · Other', vi: 'Component · Khác', es: 'Componentes · Otros' },
}

const localeMessages: Record<SiteLocale, LocaleMessages> = {
    en: {
        languageLabel: 'Language',
        searchPlaceholder: 'Search documentation...',
        noResultsLabel: 'No results for',
        nextPageLabel: 'Next page',
        previousPageLabel: 'Previous page',
        tableOfContentsLabel: 'On this page',
        themeLabel: 'Theme',
        themeLightLabel: 'Light',
        themeDarkLabel: 'Dark',
        themeSystemLabel: 'System',
        heroDescription:
            'iSPA Element is an open source (MIT) component library for admin interfaces, websites and phone apps. One set of tokens, behavior contracts and motion rules drives the components for Vue, Laravel Blade, React, Astro, Svelte, plain HTML, Shopify, Mendix, React Native and Flutter.',
        heroPrimaryActionLabel: 'Get started',
        heroSecondaryActionLabel: 'View on GitHub',
        notFoundTitle: 'Page not found',
        notFoundDescription: 'Sorry, the page you tried to visit does not exist.',
        notFoundBackLabel: 'Return home',
        homeAriaLabel: 'Home page',
        githubAriaLabel: 'GitHub repository',
        openNavigationLabel: 'Open navigation',
        closeNavigationLabel: 'Close navigation',
    },
    vi: {
        languageLabel: 'Ngôn ngữ',
        searchPlaceholder: 'Tìm kiếm tài liệu...',
        noResultsLabel: 'Không có kết quả cho',
        nextPageLabel: 'Trang tiếp',
        previousPageLabel: 'Trang trước',
        tableOfContentsLabel: 'Nội dung trang',
        themeLabel: 'Giao diện',
        themeLightLabel: 'Sáng',
        themeDarkLabel: 'Tối',
        themeSystemLabel: 'Hệ thống',
        heroDescription:
            'iSPA Element là thư viện component mã nguồn mở (MIT) cho giao diện quản trị, website và ứng dụng điện thoại. Các component cho Vue, Laravel Blade, React, Astro, Svelte, HTML thuần, Shopify, Mendix, React Native và Flutter dùng chung một bộ token, contract mô tả hành vi và quy tắc chuyển động.',
        heroPrimaryActionLabel: 'Bắt đầu',
        heroSecondaryActionLabel: 'Xem trên GitHub',
        notFoundTitle: 'Không tìm thấy trang',
        notFoundDescription: 'Xin thứ lỗi, trang bạn truy cập không tồn tại.',
        notFoundBackLabel: 'Quay lại trang chủ',
        homeAriaLabel: 'Trang chủ',
        githubAriaLabel: 'Kho mã trên GitHub',
        openNavigationLabel: 'Mở điều hướng',
        closeNavigationLabel: 'Đóng điều hướng',
    },
    es: {
        languageLabel: 'Idioma',
        searchPlaceholder: 'Buscar en la documentación...',
        noResultsLabel: 'No hay resultados para',
        nextPageLabel: 'Página siguiente',
        previousPageLabel: 'Página anterior',
        tableOfContentsLabel: 'En esta página',
        themeLabel: 'Tema',
        themeLightLabel: 'Claro',
        themeDarkLabel: 'Oscuro',
        themeSystemLabel: 'Sistema',
        heroDescription:
            'iSPA Element es una biblioteca de componentes de código abierto (MIT) para interfaces de administración, sitios web y aplicaciones móviles. Un mismo conjunto de tokens, contratos de comportamiento y reglas de movimiento rige los componentes para Vue, Laravel Blade, React, Astro, Svelte, HTML puro, Shopify, Mendix, React Native y Flutter.',
        heroPrimaryActionLabel: 'Empezar',
        heroSecondaryActionLabel: 'Ver en GitHub',
        notFoundTitle: 'Página no encontrada',
        notFoundDescription: 'Lo sentimos, la página que intentas visitar no existe.',
        notFoundBackLabel: 'Volver al inicio',
        homeAriaLabel: 'Página de inicio',
        githubAriaLabel: 'Repositorio en GitHub',
        openNavigationLabel: 'Abrir la navegación',
        closeNavigationLabel: 'Cerrar la navegación',
    },
}

export function isSiteLocale(value?: string | null): value is SiteLocale {
    return typeof value === 'string' && siteLocaleSet.has(value as SiteLocale)
}

export function getLocaleMessages(locale: SiteLocale): LocaleMessages {
    return localeMessages[locale] ?? localeMessages[defaultSiteLocale]
}

export function localizeNavigationTitle(title: string, locale: SiteLocale) {
    return navigationTitleMap[title]?.[locale] ?? title
}

export function resolveLocaleFromPathname(pathname: string) {
    const normalizedPathname = pathname.split(/[?#]/)[0]
    const parts = normalizedPathname.split('/').filter(Boolean)
    const candidateLocale = parts[0]

    if (isSiteLocale(candidateLocale)) {
        return {
            locale: candidateLocale,
            isPrefixed: true,
            pathname: `/${parts.slice(1).join('/')}`.replace(/\/$/, '') || '/',
        }
    }

    return {
        locale: defaultSiteLocale,
        isPrefixed: false,
        pathname: normalizedPathname || '/',
    }
}

export function stripLocalePrefix(pathname: string) {
    return resolveLocaleFromPathname(pathname).pathname
}

export function withLocale(pathname: string, locale: SiteLocale) {
    const normalizedPathname = pathname.split(/[?#]/)[0] || '/'
    const strippedPathname = stripLocalePrefix(normalizedPathname)
    return strippedPathname === '/' ? `/${locale}` : `/${locale}${strippedPathname}`
}

// Root-relative links in the Markdoc content get the locale prefix; anything else is left as written.
export function localizeContentHref(href: string, locale?: SiteLocale | null) {
    if (!href || !locale) {
        return href
    }

    if (!href.startsWith('/') || href.startsWith('//')) {
        return href
    }

    const match = href.match(/^([^?#]*)([?#].*)?$/)
    const pathname = match?.[1] || href
    const suffix = match?.[2] || ''

    return `${withLocale(pathname, locale)}${suffix}`
}
