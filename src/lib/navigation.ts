import {
    type SiteLocale,
    defaultSiteLocale,
    localizeNavigationTitle,
    withLocale,
} from '@/lib/site-locale'

export type Navigation = {
    title: string
    href?: string | null
    links?: Navigation[] | null
}

// One entry per component, computed on the server from the contracts (see getComponentNav).
export type ComponentNavItem = {
    id: string
    title: string
    group: string
    status: string
}

const staticSections: Navigation[] = [
    {
        title: 'Introduction',
        links: [
            { title: 'Overview', href: '/' },
            { title: 'Where to begin', href: '/getting-started/where-to-begin' },
            { title: 'Choose a package', href: '/getting-started/packages' },
            { title: 'Playground', href: '/playground' },
            { title: 'Patterns', href: '/patterns' },
            {
                title: 'Showcase',
                href: '/showcase',
                links: [
                    { title: 'Library Management', href: '/showcase/library' },
                    { title: 'Project Tasks', href: '/showcase/projects' },
                    { title: 'Course Registration', href: '/showcase/courses' },
                ],
            },
            { title: 'Starters', href: '/starters' },
        ],
    },
    {
        title: 'Getting started',
        links: [
            { title: 'Vue', href: '/getting-started/vue' },
            { title: 'Blade + Alpine', href: '/getting-started/blade' },
            { title: 'Laravel Rust', href: '/getting-started/laravel-rust' },
            { title: 'React and Next.js', href: '/getting-started/react' },
            { title: 'Plain HTML', href: '/getting-started/html' },
            { title: 'Astro', href: '/getting-started/astro' },
            { title: 'Svelte and SvelteKit', href: '/getting-started/svelte' },
            { title: 'Shopify', href: '/getting-started/shopify' },
            { title: 'Mendix', href: '/getting-started/mendix' },
            { title: 'React Native', href: '/getting-started/react-native' },
            { title: 'Flutter', href: '/getting-started/flutter' },
            { title: 'Compiled CSS', href: '/getting-started/css' },
            { title: 'Tokens only', href: '/getting-started/tokens' },
        ],
    },
    {
        title: 'Build an application',
        links: [
            { title: 'Your first CRUD with Vue', href: '/guides/first-crud-vue' },
            { title: 'Your first CRUD with Laravel Blade', href: '/guides/first-crud-blade' },
            { title: 'Your first CRUD with React', href: '/guides/first-crud-react' },
            { title: 'Your first CRUD with plain HTML', href: '/guides/first-crud-html' },
            { title: 'From a starter to your own', href: '/guides/from-starter' },
            { title: 'Add it to a Laravel project', href: '/guides/existing-laravel' },
            { title: 'Fit it into your own CSS', href: '/guides/existing-project' },
        ],
    },
    {
        title: 'Guides',
        links: [
            { title: 'Theming', href: '/guides/theming' },
            { title: 'Expressive layer', href: '/guides/expressive' },
            { title: 'Accessibility and motion', href: '/guides/accessibility' },
            { title: 'Server errors in a form', href: '/guides/server-errors' },
            { title: 'Forms in React', href: '/guides/react-form' },
            { title: 'Remote select in Blade', href: '/guides/blade-remote-select' },
            { title: 'Tables on a phone', href: '/guides/responsive-table' },
            { title: 'Dates and times', href: '/guides/dates' },
            { title: 'Check prop names in Vue', href: '/guides/vue-type-check' },
            { title: 'Check Blade views', href: '/guides/blade-check' },
            { title: 'Troubleshooting', href: '/guides/troubleshooting' },
            { title: 'Browser support and limits', href: '/guides/browser-support' },
            { title: 'Upgrading', href: '/guides/upgrading' },
            { title: 'Using iSPA Element with AI agents', href: '/guides/ai-agents' },
            { title: 'Tell Codex when to use the skill', href: '/guides/codex-agents-md' },
            { title: 'Status and support', href: '/support' },
            { title: 'Credits', href: '/credits' },
        ],
    },
]

/** The links in the header. */
export function getSiteLinks(locale: SiteLocale) {
    return [
        { title: 'Docs', href: '/getting-started/packages' },
        { title: 'Components', href: '/components' },
        { title: 'Patterns', href: '/patterns' },
        { title: 'Showcase', href: '/showcase', short: { es: 'Aplicaciones' } },
        { title: 'Starters', href: '/starters' },
    ].map(({ title, href, short }: { title: string; href: string; short?: Partial<Record<SiteLocale, string>> }) => ({
        // The header has one row. A name that is too long for it gets a shorter one here.
        title: short?.[locale] ?? localizeNavigationTitle(title, locale),
        href: withLocale(href, locale),
    }))
}

function buildSections(components: ComponentNavItem[]): Navigation[] {
    // The server sends the components in the order of the groups (getComponentNav).
    const groups = [...new Set(components.map((component) => component.group))].flatMap((group) => {
        const items = components.filter((component) => component.group === group)
        return items.length
            ? [
                  {
                      title: `Components · ${group}`,
                      links: items.map((item) => ({ title: item.title, href: `/components/${item.id}` })),
                  },
              ]
            : []
    })

    return [
        ...staticSections,
        { title: 'Components · Overview', links: [{ title: 'All components', href: '/components' }] },
        ...groups,
    ]
}

function mapNavigationLinks(items: Navigation[], locale: SiteLocale): Navigation[] {
    return items.map((item) => ({
        ...item,
        title: localizeNavigationTitle(item.title, locale),
        href: item.href ? withLocale(item.href, locale) : item.href,
        links: item.links ? mapNavigationLinks(item.links, locale) : item.links,
    }))
}

export function getNavigation(
    components: ComponentNavItem[],
    locale: SiteLocale = defaultSiteLocale
): Navigation[] {
    return mapNavigationLinks(buildSections(components), locale)
}

export function flattenNavigationLinks(items: Navigation[]) {
    const links: Navigation[] = []

    function visit(entries: Navigation[]) {
        entries.forEach((entry) => {
            if (entry.href) {
                links.push(entry)
            }

            if (entry.links) {
                visit(entry.links)
            }
        })
    }

    visit(items)

    return links
}

export function findClosestNavigationLink(navigation: Navigation[], pathname: string) {
    const links = flattenNavigationLinks(navigation.flatMap((section) => section.links ?? []))
    const currentPath = pathname.split(/[?#]/)[0].replace(/(.)\/$/, '$1')

    return links.find((link) => link.href === currentPath) ?? null
}

export function findSectionTitleForPath(navigation: Navigation[], pathname: string) {
    const normalizedPathname = pathname.split(/[?#]/)[0]

    return (
        navigation.find((section) =>
            flattenNavigationLinks(section.links ?? []).some(
                (link) => link.href === normalizedPathname
            )
        )?.title ?? null
    )
}
