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
    notFoundTitle: string
    notFoundDescription: string
    notFoundBackLabel: string
    homeAriaLabel: string
    githubAriaLabel: string
    openNavigationLabel: string
    closeNavigationLabel: string
    siteNavigationLabel: string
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
    'Where to begin': { en: 'Where to begin', vi: 'Bắt đầu từ đâu', es: 'Por dónde empezar' },
    'Choose a package': { en: 'Choose a package', vi: 'Chọn package', es: 'Elige un paquete' },
    Docs: { en: 'Docs', vi: 'Tài liệu', es: 'Documentación' },
    Components: { en: 'Components', vi: 'Component', es: 'Componentes' },
    Playground: { en: 'Playground', vi: 'Playground', es: 'Playground' },
    Patterns: { en: 'Patterns', vi: 'Mẫu giao diện', es: 'Patrones' },
    Showcase: { en: 'Showcase', vi: 'Ứng dụng mẫu', es: 'Aplicaciones de ejemplo' },
    'Library Management': { en: 'Library Management', vi: 'Quản lý thư viện', es: 'Gestión de biblioteca' },
    'Project Tasks': { en: 'Project Tasks', vi: 'Dự án và công việc', es: 'Proyectos y tareas' },
    'Course Registration': { en: 'Course Registration', vi: 'Đăng ký khóa học', es: 'Inscripción a cursos' },
    Starters: { en: 'Starters', vi: 'Starter kit', es: 'Proyectos iniciales' },
    'Getting started': { en: 'Getting started', vi: 'Bắt đầu', es: 'Primeros pasos' },
    'React and Next.js': { en: 'React and Next.js', vi: 'React và Next.js', es: 'React y Next.js' },
    'Plain HTML': { en: 'Plain HTML', vi: 'HTML thuần', es: 'HTML puro' },
    'Svelte and SvelteKit': { en: 'Svelte and SvelteKit', vi: 'Svelte và SvelteKit', es: 'Svelte y SvelteKit' },
    'Compiled CSS': { en: 'Compiled CSS', vi: 'CSS đã biên dịch sẵn', es: 'CSS compilado' },
    'Tokens only': { en: 'Tokens only', vi: 'Chỉ dùng token', es: 'Solo tokens' },
    Guides: { en: 'Guides', vi: 'Hướng dẫn', es: 'Guías' },
    Theming: { en: 'Theming', vi: 'Theming', es: 'Temas' },
    'Expressive layer': { en: 'Expressive layer', vi: 'Lớp expressive', es: 'Capa expresiva' },
    'Accessibility and motion': { en: 'Accessibility and motion', vi: 'Khả năng truy cập và chuyển động', es: 'Accesibilidad y movimiento' },
    'Build an application': { en: 'Build an application', vi: 'Xây dựng ứng dụng', es: 'Crea una aplicación' },
    'Your first CRUD with Vue': { en: 'Your first CRUD with Vue', vi: 'CRUD đầu tiên với Vue', es: 'Tu primer CRUD con Vue' },
    'Your first CRUD with Laravel Blade': {
        en: 'Your first CRUD with Laravel Blade',
        vi: 'CRUD đầu tiên với Laravel Blade',
        es: 'Tu primer CRUD con Laravel Blade',
    },
    'Your first CRUD with React': { en: 'Your first CRUD with React', vi: 'CRUD đầu tiên với React', es: 'Tu primer CRUD con React' },
    'Your first CRUD with plain HTML': {
        en: 'Your first CRUD with plain HTML',
        vi: 'CRUD đầu tiên với HTML thuần',
        es: 'Tu primer CRUD con HTML puro',
    },
    'Add it to a Laravel project': { en: 'Add it to a Laravel project', vi: 'Thêm vào dự án Laravel có sẵn', es: 'Añádela a un proyecto Laravel' },
    'Fit it into your own CSS': { en: 'Fit it into your own CSS', vi: 'Dùng trong dự án có CSS riêng', es: 'Intégrala con tu propio CSS' },
    'Status and support': { en: 'Status and support', vi: 'Tình trạng và hỗ trợ', es: 'Estado y soporte' },
    'From a starter to your own': { en: 'From a starter to your own', vi: 'Từ starter kit đến ứng dụng riêng', es: 'De un proyecto inicial al tuyo' },
    'Server errors in a form': { en: 'Server errors in a form', vi: 'Lỗi từ server trong form', es: 'Errores del servidor en un formulario' },
    'Forms in React': { en: 'Forms in React', vi: 'Form trong React', es: 'Formularios en React' },
    'Remote select in Blade': { en: 'Remote select in Blade', vi: 'Select tìm trên server trong Blade', es: 'Select remoto en Blade' },
    'Tables on a phone': { en: 'Tables on a phone', vi: 'Bảng trên điện thoại', es: 'Tablas en el teléfono' },
    'Dates and times': { en: 'Dates and times', vi: 'Ngày và giờ', es: 'Fechas y horas' },
    'Browser support and limits': { en: 'Browser support and limits', vi: 'Trình duyệt và giới hạn', es: 'Navegadores y límites' },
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
    'Components · Feedback': { en: 'Components · Feedback', vi: 'Component · Phản hồi', es: 'Componentes · Mensajes y estado' },
    'Components · Marketing': { en: 'Components · Marketing', vi: 'Component · Trang giới thiệu', es: 'Componentes · Marketing' },
    'Components · Other': { en: 'Components · Other', vi: 'Component · Khác', es: 'Componentes · Otros' },
}

const localeMessages: Record<SiteLocale, LocaleMessages> = {
    en: {
        languageLabel: 'Language',
        searchPlaceholder: 'Search the docs',
        noResultsLabel: 'No results for',
        nextPageLabel: 'Next page',
        previousPageLabel: 'Previous page',
        tableOfContentsLabel: 'On this page',
        themeLabel: 'Theme',
        themeLightLabel: 'Light',
        themeDarkLabel: 'Dark',
        themeSystemLabel: 'System',
        notFoundTitle: 'Page not found',
        notFoundDescription: 'Sorry, the page you tried to visit does not exist.',
        notFoundBackLabel: 'Return home',
        homeAriaLabel: 'Home page',
        githubAriaLabel: 'GitHub repository',
        openNavigationLabel: 'Open navigation',
        closeNavigationLabel: 'Close navigation',
        siteNavigationLabel: 'Main',
    },
    vi: {
        languageLabel: 'Ngôn ngữ',
        searchPlaceholder: 'Tìm trong tài liệu',
        noResultsLabel: 'Không có kết quả cho',
        nextPageLabel: 'Trang tiếp',
        previousPageLabel: 'Trang trước',
        tableOfContentsLabel: 'Nội dung trang',
        themeLabel: 'Giao diện',
        themeLightLabel: 'Sáng',
        themeDarkLabel: 'Tối',
        themeSystemLabel: 'Hệ thống',
        notFoundTitle: 'Không tìm thấy trang',
        notFoundDescription: 'Xin thứ lỗi, trang bạn truy cập không tồn tại.',
        notFoundBackLabel: 'Quay lại trang chủ',
        homeAriaLabel: 'Trang chủ',
        githubAriaLabel: 'Kho mã trên GitHub',
        openNavigationLabel: 'Mở điều hướng',
        closeNavigationLabel: 'Đóng điều hướng',
        siteNavigationLabel: 'Chính',
    },
    es: {
        languageLabel: 'Idioma',
        searchPlaceholder: 'Buscar en la documentación',
        noResultsLabel: 'No hay resultados para',
        nextPageLabel: 'Página siguiente',
        previousPageLabel: 'Página anterior',
        tableOfContentsLabel: 'En esta página',
        themeLabel: 'Tema',
        themeLightLabel: 'Claro',
        themeDarkLabel: 'Oscuro',
        themeSystemLabel: 'Sistema',
        notFoundTitle: 'Página no encontrada',
        notFoundDescription: 'Lo sentimos, la página que intentas visitar no existe.',
        notFoundBackLabel: 'Volver al inicio',
        homeAriaLabel: 'Página de inicio',
        githubAriaLabel: 'Repositorio en GitHub',
        openNavigationLabel: 'Abrir la navegación',
        closeNavigationLabel: 'Cerrar la navegación',
        siteNavigationLabel: 'Principal',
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
