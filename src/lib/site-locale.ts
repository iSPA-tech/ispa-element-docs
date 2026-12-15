export type SiteLocale = 'en' | 'vi'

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

export const siteLocales: SiteLocale[] = ['en', 'vi']

// English first: the Vietnamese pages fall back to the English content until they are translated.
export const defaultSiteLocale: SiteLocale = 'en'

const siteLocaleSet = new Set(siteLocales)

// Sidebar titles that differ per language. A title that is not listed here is shown as written.
const navigationTitleMap: Record<string, Record<SiteLocale, string>> = {
    Introduction: { en: 'Introduction', vi: 'Giới thiệu' },
    Overview: { en: 'Overview', vi: 'Tổng quan' },
    'Getting started: Vue': { en: 'Getting started: Vue', vi: 'Bắt đầu: Vue' },
    'Getting started: Blade + Alpine': { en: 'Getting started: Blade + Alpine', vi: 'Bắt đầu: Blade + Alpine' },
    'Getting started: tokens only': { en: 'Getting started: tokens only', vi: 'Bắt đầu: chỉ dùng token' },
    Guides: { en: 'Guides', vi: 'Hướng dẫn' },
    Theming: { en: 'Theming', vi: 'Giao diện và token' },
    'Expressive layer': { en: 'Expressive layer', vi: 'Lớp biểu cảm' },
    'Accessibility and motion': { en: 'Accessibility and motion', vi: 'Khả năng truy cập và chuyển động' },
    'Migrating from Ant Design Vue': { en: 'Migrating from Ant Design Vue', vi: 'Chuyển từ Ant Design Vue' },
    'All components': { en: 'All components', vi: 'Tất cả component' },
    'Components · General': { en: 'Components · General', vi: 'Component · Chung' },
    'Components · Layout': { en: 'Components · Layout', vi: 'Component · Bố cục' },
    'Components · Navigation': { en: 'Components · Navigation', vi: 'Component · Điều hướng' },
    'Components · Data entry': { en: 'Components · Data entry', vi: 'Component · Nhập liệu' },
    'Components · Data display': { en: 'Components · Data display', vi: 'Component · Hiển thị dữ liệu' },
    'Components · Feedback': { en: 'Components · Feedback', vi: 'Component · Phản hồi' },
    'Components · Marketing': { en: 'Components · Marketing', vi: 'Component · Trang giới thiệu' },
    'Components · Other': { en: 'Components · Other', vi: 'Component · Khác' },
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
            'iSPA Element is an open source (MIT) component library for admin interfaces. One set of behavior contracts, tokens and motion rules drives a Vue adapter and a Blade + Alpine adapter.',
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
            'iSPA Element là thư viện component mã nguồn mở (MIT) cho giao diện quản trị. Một bộ hợp đồng hành vi, token và quy tắc chuyển động chạy chung cho adapter Vue và adapter Blade + Alpine.',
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
