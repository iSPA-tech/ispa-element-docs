import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import slugify from '@sindresorhus/slugify'
import clsx from 'clsx'

import { CopyButton } from '@/components/home/CopyButton'
import { Footer } from '@/components/home/Footer'
import { LiveListLoader } from '@/components/home/LiveListLoader'
import adminLight from '@/images/home/admin-list-light.webp'
import libraryDark from '@/images/home/library-dark.webp'
import libraryLight from '@/images/home/library-light.webp'
import { componentCount, componentHighlights, libraryVersion } from '@/lib/content/home.mjs'
import { fill, getHomeMessages, type HomeMessages } from '@/lib/home-messages'
import { links } from '@/lib/links'
import { localizeContentHref, localizeNavigationTitle, type SiteLocale } from '@/lib/site-locale'

const container = 'mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-12'
const focus =
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:focus-visible:outline-sky-400'
const textLink = `rounded-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:decoration-sky-400 ${focus}`
const primary = `inline-flex items-center rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold leading-5 text-white hover:bg-sky-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 ${focus}`
const secondary = `inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold leading-5 text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 dark:bg-white/5 dark:text-white dark:ring-white/20 dark:hover:bg-white/10 ${focus}`
const body = 'text-base leading-7 text-slate-600 dark:text-slate-300'

function Section({
    title,
    children,
    className,
}: {
    title: string
    children: React.ReactNode
    className?: string
}) {
    const id = slugify(title)

    return (
        <section aria-labelledby={id} className={clsx('py-14 lg:py-20', className)}>
            {children}
        </section>
    )
}

function Title({ children, className }: { children: string; className?: string }) {
    return (
        <h2
            id={slugify(children)}
            className={clsx(
                'scroll-mt-28 text-balance font-display text-3xl tracking-tight text-slate-900 dark:text-white sm:text-4xl',
                className
            )}
        >
            {children}
        </h2>
    )
}

function Code({
    code,
    copy,
    copied,
    label,
}: {
    code: string
    copy?: string
    copied?: string
    label: string
}) {
    return (
        <figure className="overflow-hidden rounded-xl bg-slate-900 dark:bg-slate-950 dark:ring-1 dark:ring-inset dark:ring-white/10">
            <figcaption className="flex min-h-10 items-center justify-between gap-4 border-b border-white/10 px-4 py-1.5 text-xs font-medium text-slate-300">
                {label}
                {copy && copied && <CopyButton text={code} label={copy} copiedLabel={copied} />}
            </figcaption>
            <pre className="whitespace-pre-wrap px-4 py-3.5 font-mono text-[0.8125rem] leading-6 text-slate-100 [overflow-wrap:anywhere]">
                <code>{code}</code>
            </pre>
        </figure>
    )
}

type FrameworkId = keyof HomeMessages['frameworks']['needs']

// Written out, because Tailwind reads the classes from the source. The panel of the chosen radio button is shown by CSS
// alone, so the choice also works before, and without, a script.
const panelClass: Record<FrameworkId, string> = {
    vue: 'group-has-[#framework-vue:checked]/frameworks:block',
    blade: 'group-has-[#framework-blade:checked]/frameworks:block',
    react: 'group-has-[#framework-react:checked]/frameworks:block',
    html: 'group-has-[#framework-html:checked]/frameworks:block',
    alpine: 'group-has-[#framework-alpine:checked]/frameworks:block',
    svelte: 'group-has-[#framework-svelte:checked]/frameworks:block',
    astro: 'group-has-[#framework-astro:checked]/frameworks:block',
    shopify: 'group-has-[#framework-shopify:checked]/frameworks:block',
}

function frameworksOf(t: HomeMessages['frameworks'], version: string) {
    const npm = (names: string) =>
        `npm install --save-exact ${names.replace(/@ispa-tech\/[\w-]+/g, (name) => `${name}@${version}`)}`
    const cdn = `https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@${version}/dist`

    return [
        {
            title: t.first,
            items: [
                {
                    id: 'vue',
                    label: 'Vue',
                    href: '/getting-started/vue',
                    install: npm('@ispa-tech/element-vue @ispa-tech/element-tokens dayjs'),
                    use: `import { IButton } from '@ispa-tech/element-vue'\n\n<IButton variant="primary" :loading="saving" @click="save">Save</IButton>`,
                },
                {
                    id: 'blade',
                    label: 'Laravel Blade',
                    href: '/getting-started/blade',
                    install: `composer require ispa-tech/element-blade:${version}\n${npm('alpinejs @ispa-tech/element-alpine @ispa-tech/element-tokens')}`,
                    use: `<x-ispa::form-item name="email" label="Email">\n  <x-ispa::input name="email" :value="old('email')" />\n</x-ispa::form-item>`,
                },
            ],
        },
        {
            title: t.second,
            items: [
                {
                    id: 'react',
                    label: 'React',
                    href: '/getting-started/react',
                    install: npm('@ispa-tech/element-react @ispa-tech/element-css'),
                    use: `import '@ispa-tech/element-css/all.css'\nimport { IButton } from '@ispa-tech/element-react'\n\n<IButton variant="primary" loading={saving} onClick={save}>Save</IButton>`,
                },
                {
                    id: 'html',
                    label: 'HTML',
                    href: '/getting-started/html',
                    install: `<link rel="stylesheet" href="${cdn}/element.css" />\n<script src="${cdn}/element.iife.js" defer></script>`,
                    use: `<button type="button" class="ispa-button ispa-button--primary ispa-button--base">Save</button>`,
                },
                {
                    id: 'alpine',
                    label: 'Alpine.js',
                    href: '/getting-started/blade',
                    install: npm('alpinejs @ispa-tech/element-alpine'),
                    use: `import Alpine from 'alpinejs'\nimport IspaAlpine from '@ispa-tech/element-alpine'\n\nAlpine.plugin(IspaAlpine)\nAlpine.start()`,
                },
            ],
        },
        {
            title: t.third,
            items: [
                {
                    id: 'svelte',
                    label: 'Svelte',
                    href: '/getting-started/svelte',
                    install: npm('@ispa-tech/element-svelte'),
                    use: `import { IButton } from '@ispa-tech/element-svelte'\n\n<IButton variant="primary" onclick={save}>Save</IButton>`,
                },
                {
                    id: 'astro',
                    label: 'Astro',
                    href: '/getting-started/astro',
                    install: npm('@ispa-tech/element-astro'),
                    use: `import { IButton } from '@ispa-tech/element-astro'\n\n<IButton variant="primary" id="save">Save</IButton>`,
                },
                {
                    id: 'shopify',
                    label: 'Shopify',
                    href: '/getting-started/shopify',
                    install: fill(t.shopifyInstall, { version }),
                    use: 'shopify app dev',
                },
            ],
        },
    ] satisfies Array<{
        title: string
        items: Array<{ id: FrameworkId; label: string; href: string; install: string; use: string }>
    }>
}

function Frameworks({
    locale,
    t,
    version,
    total,
}: {
    locale: SiteLocale
    t: HomeMessages['frameworks']
    version: string
    total: number
}) {
    const groups = frameworksOf(t, version)
    const coverage = (id: FrameworkId) => {
        if (id === 'alpine') return t.behaviour
        if (id === 'shopify') return t.blocks
        return fill(t.count, { count: componentCount(id), total })
    }
    const native = fill(t.nativeText, {
        rn: componentCount('react-native'),
        flutter: componentCount('flutter'),
    })

    return (
        <Section title={t.title}>
            <div className={container}>
                <Title>{t.title}</Title>
                <p className={clsx(body, 'mt-4 max-w-3xl')}>{fill(t.intro, { total, version })}</p>

                <div className="group/frameworks mt-10 grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12">
                    <fieldset>
                        <legend className="sr-only">{t.legend}</legend>
                        <div className="space-y-6">
                            {groups.map((group) => (
                                <div key={group.title}>
                                    <p className="text-sm font-medium leading-6 text-slate-500 dark:text-slate-400">
                                        {group.title}
                                    </p>
                                    <div className="mt-2 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-700/70 dark:border-slate-700/70">
                                        {group.items.map(({ id, label }) => (
                                            <label
                                                key={id}
                                                className="flex cursor-pointer items-center gap-3 px-2 py-2.5 text-sm leading-6 text-slate-700 hover:bg-slate-50 has-[:checked]:bg-sky-50 has-[:checked]:font-semibold has-[:checked]:text-slate-900 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sky-600 dark:text-slate-300 dark:hover:bg-white/5 dark:has-[:checked]:bg-sky-400/10 dark:has-[:checked]:text-white dark:has-[:focus-visible]:outline-sky-400"
                                            >
                                                <input
                                                    type="radio"
                                                    id={`framework-${id}`}
                                                    name="framework"
                                                    value={id}
                                                    defaultChecked={id === 'vue'}
                                                    aria-describedby={`framework-${id}-count`}
                                                    className="h-4 w-4 flex-none accent-sky-700 outline-none dark:accent-sky-400"
                                                />
                                                <span className="flex-auto">{label}</span>
                                                <span
                                                    id={`framework-${id}-count`}
                                                    className="font-normal tabular-nums text-slate-600 dark:text-slate-400"
                                                >
                                                    {coverage(id)}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </fieldset>

                    <div className="min-w-0">
                        {groups.flatMap((group) =>
                            group.items.map(({ id, label, href, install, use }) => (
                                <div key={id} className={clsx('hidden space-y-4', panelClass[id])}>
                                    <h3 className="font-display text-xl leading-7 text-slate-900 dark:text-white">
                                        {label}
                                    </h3>
                                    <p className={clsx(body, 'max-w-2xl')}>{t.needs[id]}</p>
                                    <Code
                                        label={t.install}
                                        code={install}
                                        copy={id === 'shopify' ? undefined : t.copy}
                                        copied={t.copied}
                                    />
                                    <Code label={t.use} code={use} />
                                    <p className="text-base leading-7">
                                        <Link
                                            href={localizeContentHref(href, locale)}
                                            className={textLink}
                                        >
                                            {fill(t.guide, { name: label })}
                                        </Link>
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <p className={clsx(body, 'mt-10')}>
                    {native}{' '}
                    <Link
                        href={localizeContentHref('/getting-started/packages', locale)}
                        className={textLink}
                    >
                        {t.compare}
                    </Link>
                </p>
            </div>
        </Section>
    )
}

/** With `dark`, one picture for each theme; the browser does not load the one that is not shown. The admin list has no dark theme. */
function Picture({
    light,
    dark,
    alt,
    sizes,
}: {
    light: StaticImageData
    dark?: StaticImageData
    alt: string
    sizes: string
}) {
    const className = 'h-auto w-full rounded-lg ring-1 ring-slate-900/10 dark:ring-white/10'

    return (
        <>
            <Image
                src={light}
                alt={alt}
                sizes={sizes}
                className={clsx(className, dark && 'dark:hidden')}
            />
            {dark && (
                <Image
                    src={dark}
                    alt={alt}
                    sizes={sizes}
                    className={clsx(className, 'hidden dark:block')}
                />
            )}
        </>
    )
}

export function HomePage({ locale }: { locale: SiteLocale }) {
    const t = getHomeMessages(locale)
    const version = libraryVersion()
    const { total, groups } = componentHighlights()
    const to = (href: string) => localizeContentHref(href, locale)
    const starters = [
        { label: 'Vue', folder: 'vue' },
        { label: 'React', folder: 'react' },
        { label: 'Laravel Blade', folder: 'laravel-blade' },
    ]

    return (
        <>
            <main>
                <div className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40">
                    <div
                        className={clsx(
                            container,
                            'grid grid-cols-[minmax(0,1fr)] gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-12 xl:gap-20 xl:py-20'
                        )}
                    >
                        <div>
                            <h1 className="text-balance font-display text-4xl tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-6xl xl:leading-[1.08]">
                                {t.hero.title}
                            </h1>
                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                                {t.hero.lead}
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href={to('/getting-started/packages')} className={primary}>
                                    {t.hero.start}
                                </Link>
                                <Link href={to('/components')} className={secondary}>
                                    {t.hero.components}
                                </Link>
                            </div>
                            <ul
                                role="list"
                                className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6"
                            >
                                <li>
                                    <a href={links.library} className={textLink}>
                                        {t.hero.demo}
                                    </a>
                                </li>
                                <li>
                                    <Link href={to('/starters')} className={textLink}>
                                        {t.hero.starter}
                                    </Link>
                                </li>
                                <li>
                                    <a href={links.repository} className={textLink}>
                                        GitHub
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="min-w-0">
                            <section
                                aria-labelledby="live-list"
                                className="overflow-hidden rounded-xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/10 dark:bg-slate-800 dark:shadow-none dark:ring-white/10"
                            >
                                <h2
                                    id="live-list"
                                    className="border-b border-slate-200 px-4 py-3 font-display text-base leading-6 text-slate-900 dark:border-slate-700 dark:text-white sm:px-5"
                                >
                                    {t.live.title}
                                </h2>
                                {/* A fixed smallest height: a filter that leaves two rows does not move the page. */}
                                <div className="min-h-[36rem] sm:min-h-[27.5rem]">
                                    <LiveListLoader texts={t.live} />
                                </div>
                            </section>
                            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                                {t.hero.caption}
                            </p>
                        </div>
                    </div>
                </div>

                <Frameworks locale={locale} t={t.frameworks} version={version} total={total} />

                <Section
                    title={t.apps.title}
                    className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40"
                >
                    <div className={container}>
                        <Title>{t.apps.title}</Title>
                        <p className={clsx(body, 'mt-4 max-w-2xl')}>{t.apps.intro}</p>
                        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-12">
                            <article>
                                <Picture
                                    light={libraryLight}
                                    dark={libraryDark}
                                    alt={t.apps.library.alt}
                                    sizes="(min-width: 1024px) 60vw, 100vw"
                                />
                                <h3 className="mt-6 font-display text-xl leading-7 text-slate-900 dark:text-white">
                                    {t.apps.library.name}
                                </h3>
                                <p className={clsx(body, 'mt-2 max-w-2xl')}>
                                    {t.apps.library.text}
                                </p>
                                <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <a href={links.library} className={primary}>
                                        {t.apps.open}
                                        <span className="sr-only">: {t.apps.library.name}</span>
                                    </a>
                                    <a
                                        href={links.librarySource}
                                        className={clsx(textLink, 'text-sm leading-6')}
                                    >
                                        {t.apps.source}
                                        <span className="sr-only">: {t.apps.library.name}</span>
                                    </a>
                                </p>
                            </article>
                            <article>
                                <Picture
                                    light={adminLight}
                                    alt={t.apps.admin.alt}
                                    sizes="(min-width: 1024px) 36vw, 100vw"
                                />
                                <h3 className="mt-6 font-display text-xl leading-7 text-slate-900 dark:text-white">
                                    {t.apps.admin.name}
                                </h3>
                                <p className={clsx(body, 'mt-2')}>{t.apps.admin.text}</p>
                                <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <a href={links.adminList} className={secondary}>
                                        {t.apps.open}
                                        <span className="sr-only">: {t.apps.admin.name}</span>
                                    </a>
                                    <a
                                        href={links.adminListSource}
                                        className={clsx(textLink, 'text-sm leading-6')}
                                    >
                                        {t.apps.source}
                                        <span className="sr-only">: {t.apps.admin.name}</span>
                                    </a>
                                </p>
                            </article>
                        </div>
                    </div>
                </Section>

                <Section title={t.starters.title}>
                    <div
                        className={clsx(
                            container,
                            'grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20'
                        )}
                    >
                        <div>
                            <Title>{t.starters.title}</Title>
                            <p className={clsx(body, 'mt-4')}>{t.starters.intro}</p>
                            <p className="mt-4 text-base font-medium leading-7 text-slate-900 dark:text-white">
                                {t.starters.warning}
                            </p>
                            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base leading-7">
                                <Link href={to('/starters')} className={textLink}>
                                    {t.starters.more}
                                </Link>
                                <a href={links.starters} className={textLink}>
                                    {t.starters.source}
                                </a>
                            </p>
                        </div>
                        <div className="space-y-4">
                            {starters.map(({ label, folder }) => (
                                <Code
                                    key={folder}
                                    label={label}
                                    code={`npx degit iSPA-tech/element-starters/${folder} my-app`}
                                    copy={t.frameworks.copy}
                                    copied={t.frameworks.copied}
                                />
                            ))}
                        </div>
                    </div>
                </Section>

                <Section
                    title={t.components.title}
                    className="border-t border-slate-200 dark:border-slate-800"
                >
                    <div className={container}>
                        <Title>{t.components.title}</Title>
                        <p className={clsx(body, 'mt-4 max-w-3xl')}>{t.components.intro}</p>
                        <dl className="mt-10 border-t border-slate-200 dark:border-slate-800">
                            {groups.map(({ group, links: items }) => (
                                <div
                                    key={group}
                                    className="grid gap-x-8 gap-y-2 border-b border-slate-200 py-4 dark:border-slate-800 sm:grid-cols-[14rem_minmax(0,1fr)]"
                                >
                                    <dt className="font-display text-base leading-7 text-slate-900 dark:text-white">
                                        {
                                            localizeNavigationTitle(
                                                `Components · ${group}`,
                                                locale
                                            ).split(' · ')[1]
                                        }
                                    </dt>
                                    <dd className="flex flex-wrap gap-x-5 gap-y-1">
                                        {items.map(
                                            ({ id, title }: { id: string; title: string }) => (
                                                <Link
                                                    key={id}
                                                    href={to(`/components/${id}`)}
                                                    prefetch={false}
                                                    className={clsx(
                                                        'rounded-sm py-0.5 text-base leading-6 text-slate-600 underline-offset-4 hover:text-sky-700 hover:underline dark:text-slate-300 dark:hover:text-sky-400',
                                                        focus
                                                    )}
                                                >
                                                    {title}
                                                </Link>
                                            )
                                        )}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-8">
                            <Link href={to('/components')} className={secondary}>
                                {fill(t.components.all, { total })}
                            </Link>
                        </p>
                    </div>
                </Section>

                <Section
                    title={t.forms.title}
                    className="border-t border-slate-200 dark:border-slate-800"
                >
                    <div className={container}>
                        <Title>{t.forms.title}</Title>
                        <p className={clsx(body, 'mt-4 max-w-2xl')}>{t.forms.intro}</p>
                        <ul role="list" className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
                            {t.forms.items.map((item) => (
                                <li key={item.title} className="max-w-xl">
                                    <h3 className="font-display text-xl leading-7">
                                        <Link
                                            href={to(item.href)}
                                            className={clsx(textLink, 'font-normal')}
                                        >
                                            {item.title}
                                        </Link>
                                    </h3>
                                    <p className={clsx(body, 'mt-2')}>{item.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Section>

                <Section
                    title={t.access.title}
                    className="border-t border-slate-200 dark:border-slate-800"
                >
                    <div
                        className={clsx(
                            container,
                            'grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20'
                        )}
                    >
                        <div>
                            <Title>{t.access.title}</Title>
                            <p className={clsx(body, 'mt-4')}>{t.access.intro}</p>
                            <ul
                                className={clsx(
                                    body,
                                    'mt-6 list-disc space-y-2 pl-5 marker:text-slate-400'
                                )}
                            >
                                {t.access.checks.map((check) => (
                                    <li key={check}>{check}</li>
                                ))}
                            </ul>
                            <p className="mt-6 text-base font-medium leading-7 text-slate-900 dark:text-white">
                                {t.access.notChecked}
                            </p>
                            <p className="mt-4 text-base leading-7">
                                <Link href={to('/guides/accessibility')} className={textLink}>
                                    {t.access.more}
                                </Link>
                            </p>
                        </div>
                        <div className="lg:pt-3">
                            <h3 className="font-display text-xl leading-7 text-slate-900 dark:text-white">
                                {t.access.keysTitle}
                            </h3>
                            <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                                {t.access.keys.map(({ keys, text }) => (
                                    <div
                                        key={text}
                                        className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-3"
                                    >
                                        <dt className="flex gap-1.5">
                                            {keys.map((key) => (
                                                <kbd
                                                    key={key}
                                                    className="h-7 min-w-7 rounded-md border border-slate-300 bg-slate-50 px-2 text-center font-sans text-sm leading-6 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                                >
                                                    {key}
                                                </kbd>
                                            ))}
                                        </dt>
                                        <dd className={body}>{text}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </Section>

                <Section
                    title={t.agents.title}
                    className="border-t border-slate-200 dark:border-slate-800"
                >
                    <div
                        className={clsx(
                            container,
                            'grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20'
                        )}
                    >
                        <div>
                            <Title>{t.agents.title}</Title>
                            <p className={clsx(body, 'mt-4')}>{t.agents.intro}</p>
                            <div className="mt-8">
                                <Code
                                    label={t.agents.installTitle}
                                    code={
                                        'claude plugin marketplace add iSPA-tech/ispa-element\nclaude plugin install ispa-element@ispa-element'
                                    }
                                    copy={t.frameworks.copy}
                                    copied={t.frameworks.copied}
                                />
                            </div>
                        </div>
                        <div>
                            <dl className="space-y-6">
                                {t.agents.items.map(({ title, text }) => (
                                    <div key={title}>
                                        <dt className="font-display text-xl leading-7 text-slate-900 dark:text-white">
                                            {title === 'llms.txt' ? (
                                                <a
                                                    href="/llms.txt"
                                                    className={clsx(textLink, 'font-normal')}
                                                >
                                                    {title}
                                                </a>
                                            ) : (
                                                title
                                            )}
                                        </dt>
                                        <dd className={clsx(body, 'mt-1')}>{text}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className={clsx(body, 'mt-6')}>
                                {t.agents.review}{' '}
                                <Link href={to('/guides/ai-agents')} className={textLink}>
                                    {t.agents.more}
                                </Link>
                            </p>
                        </div>
                    </div>
                </Section>

                <Section
                    title={t.limits.title}
                    className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40"
                >
                    <div
                        className={clsx(
                            container,
                            'grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20'
                        )}
                    >
                        <div>
                            <Title>{t.limits.title}</Title>
                            <p className="mt-4 text-base leading-7">
                                <Link href={to('/guides/upgrading')} className={textLink}>
                                    {t.limits.more}
                                </Link>
                            </p>
                        </div>
                        <ul className="list-disc space-y-4 pl-5 text-lg leading-8 text-slate-700 marker:text-slate-400 dark:text-slate-300 lg:pt-1">
                            {t.limits.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </Section>

                <Section
                    title={t.contribute.title}
                    className="border-t border-slate-200 dark:border-slate-800"
                >
                    <div
                        className={clsx(
                            container,
                            'flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'
                        )}
                    >
                        <div className="max-w-2xl">
                            <Title>{t.contribute.title}</Title>
                            <p className={clsx(body, 'mt-4')}>{t.contribute.text}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <a href={links.repository} className={primary}>
                                {t.contribute.source}
                            </a>
                            <a href={links.newIssue} className={secondary}>
                                {t.contribute.bug}
                            </a>
                            <a href={links.contributing} className={secondary}>
                                {t.contribute.guide}
                            </a>
                        </div>
                    </div>
                </Section>
            </main>
            <Footer locale={locale} t={t.footer} version={version} />
        </>
    )
}
