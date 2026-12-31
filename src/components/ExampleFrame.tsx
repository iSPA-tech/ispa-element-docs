'use client'

import { useEffect, useId, useState } from 'react'
import clsx from 'clsx'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

import { Highlight } from '@/components/highlight'
import { usePlatform, type Platform } from '@/components/platform'
import { Segment } from '@/components/Segment'
import { nativePlatforms, platforms } from '@/lib/content/platforms.mjs'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

const ui = {
    en: {
        view: 'View', preview: 'Preview', code: 'Code', theme: 'Theme', light: 'Light', dark: 'Dark',
        layer: 'Expressive layer', calm: 'Calm', expressive: 'Expressive', width: 'Width', full: 'Full', source: (platform: string) => `${platform} source`,
        unavailable: 'The live example is not available because the example host is not configured. Set',
        unavailableTail: 'to the address of the example harness.',
    },
    vi: {
        view: 'Chế độ xem', preview: 'Xem trước', code: 'Mã nguồn', theme: 'Giao diện', light: 'Sáng', dark: 'Tối',
        layer: 'Lớp expressive', calm: 'Calm', expressive: 'Expressive', width: 'Chiều rộng', full: 'Đầy đủ', source: (platform: string) => `Mã nguồn ${platform}`,
        unavailable: 'Không hiển thị được ví dụ trực tiếp vì chưa cấu hình địa chỉ máy chủ ví dụ. Hãy đặt',
        unavailableTail: 'thành địa chỉ của example harness.',
    },
    es: {
        view: 'Vista', preview: 'Vista previa', code: 'Código', theme: 'Tema', light: 'Claro', dark: 'Oscuro',
        layer: 'Capa expresiva', calm: 'Serena', expressive: 'Expresiva', width: 'Ancho', full: 'Completo', source: (platform: string) => `Código fuente de ${platform}`,
        unavailable: 'El ejemplo en vivo no está disponible porque el servidor de ejemplos no está configurado. Define',
        unavailableTail: 'con la dirección del servidor de ejemplos.',
    },
}

// Where the example harness (ispa-element/apps/docs, built as a static site) is served. Empty means not configured.
const examplesBase = (process.env.NEXT_PUBLIC_ELEMENT_EXAMPLES_URL ?? '').replace(/\/$/, '')

/** The other platforms write markup. */
const languages: Partial<Record<Platform, string>> = { react: 'tsx', 'react-native': 'tsx', flutter: 'dart' }

function frameUrl(platform: Platform, id: string, name: string, theme: string, expressive: boolean) {
    const query = new URLSearchParams({ theme })
    if (expressive) {
        query.set('motion', 'expressive')
        query.set('look', 'expressive')
    }
    // The harness URL scheme is fixed, because the quality gate depends on it: /?example=<id>/<name>&theme=...
    // The slash stays literal, which URLSearchParams would encode.
    if (platform === 'blade') return `${examplesBase}/blade/${id}/${name}.html?${query}`
    // The Astro components write the elements of the plain HTML example. Their tests compare the two.
    const page = platform === 'vue' ? '' : `${platform === 'astro' ? 'html' : platform}.html`
    return `${examplesBase}/${page}?example=${id}/${name}&${query}`
}

export function ExampleFrame({
    id,
    name,
    sources,
    pictures,
    available,
}: {
    id: string
    name: string
    /** The source on each platform that has this example. */
    sources: Partial<Record<Platform, string>>
    /** The width and height of the picture of the component, on the platforms a browser cannot run. */
    pictures: Partial<Record<Platform, number[]>>
    /** The platforms that have any example of the component. */
    available: Platform[]
}) {
    const platform = usePlatform(available)
    const { resolvedTheme } = useTheme()
    const [view, setView] = useState<'preview' | 'code'>('preview')
    const [theme, setTheme] = useState<'light' | 'dark'>('light')
    const [expressive, setExpressive] = useState(false)
    const [narrow, setNarrow] = useState(false)
    const headingId = useId()
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')
    const t = ui[locale]

    // Start from the theme of the site; the toggle overrides it for this example only.
    useEffect(() => {
        setTheme(resolvedTheme === 'dark' ? 'dark' : 'light')
    }, [resolvedTheme])

    // The other platform has examples of its own.
    const source = sources[platform]
    if (source === undefined) return null
    const title = name.replace(/-/g, ' ')
    const native = nativePlatforms.includes(platform)
    const picture = pictures[platform]
    // Without a picture there is only the code to see.
    const shown = native && !picture ? 'code' : view

    return (
        <figure
            aria-labelledby={headingId}
            // Spanish controls also sit inside English fallback bodies.
            lang={locale === 'es' ? locale : undefined}
            className="not-prose my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
        >
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                <figcaption id={headingId} className="mr-auto text-sm font-medium capitalize text-slate-700 dark:text-slate-200">
                    {title}
                </figcaption>
                {(!native || picture) && (
                    <Segment
                        label={t.view}
                        value={view}
                        onChange={setView}
                        options={[
                            { value: 'preview', label: t.preview },
                            { value: 'code', label: t.code },
                        ]}
                    />
                )}
            </div>

            {shown === 'preview' ? (
                <>
                    <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/60">
                        <Segment
                            label={t.theme}
                            value={theme}
                            onChange={setTheme}
                            options={[
                                { value: 'light', label: t.light },
                                { value: 'dark', label: t.dark },
                            ]}
                        />
                        {!native && (
                            <>
                                <Segment
                                    label={t.layer}
                                    value={expressive ? 'on' : 'off'}
                                    onChange={(value) => setExpressive(value === 'on')}
                                    options={[
                                        { value: 'off', label: t.calm },
                                        { value: 'on', label: t.expressive },
                                    ]}
                                />
                                <Segment
                                    label={t.width}
                                    value={narrow ? 'narrow' : 'full'}
                                    onChange={(value) => setNarrow(value === 'narrow')}
                                    options={[
                                        { value: 'full', label: t.full },
                                        { value: 'narrow', label: '375px' },
                                    ]}
                                />
                            </>
                        )}
                    </div>
                    {picture ? (
                        <div className="bg-slate-100 dark:bg-slate-950">
                            <Image
                                src={`/examples/${platform}/${id}-${theme}.webp`}
                                alt={`${title} (${platforms[platform].label})`}
                                width={picture[0]}
                                height={picture[1]}
                                unoptimized
                                className="mx-auto block h-auto w-[390px] max-w-full"
                            />
                        </div>
                    ) : examplesBase ? (
                        <div className="overflow-x-auto bg-slate-100 dark:bg-slate-950">
                            <iframe
                                key={platform}
                                title={`${title} (${platforms[platform].label})`}
                                src={frameUrl(platform, id, name, theme, expressive)}
                                loading="lazy"
                                className={clsx(
                                    'mx-auto block h-80 resize-y border-0 bg-white',
                                    narrow ? 'w-[375px] max-w-full' : 'w-full'
                                )}
                            />
                        </div>
                    ) : (
                        <p className="bg-white p-6 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                            {t.unavailable}{' '}
                            <code>NEXT_PUBLIC_ELEMENT_EXAMPLES_URL</code> {t.unavailableTail}
                        </p>
                    )}
                </>
            ) : (
                <Highlight code={source} language={languages[platform] ?? 'markup'} theme={{ plain: {}, styles: [] }}>
                    {({ className, style, tokens, getTokenProps }) => (
                        <pre
                            tabIndex={0}
                            aria-label={t.source(platforms[platform].label)}
                            className={clsx(className, 'm-0 max-h-96 overflow-auto bg-slate-900 p-4 text-sm leading-6 dark:bg-slate-800/60')}
                            style={style}
                        >
                            <code>
                                {tokens.map((line, lineIndex) => (
                                    <span key={lineIndex}>
                                        {line
                                            .filter((token) => !token.empty)
                                            .map((token, tokenIndex) => (
                                                <span key={tokenIndex} {...getTokenProps({ token })} />
                                            ))}
                                        {'\n'}
                                    </span>
                                ))}
                            </code>
                        </pre>
                    )}
                </Highlight>
            )}
        </figure>
    )
}
