'use client'

import { useEffect, useId, useState } from 'react'
import clsx from 'clsx'
import { Highlight } from 'prism-react-renderer'
import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

type Framework = 'vue' | 'blade'

const ui = {
    en: {
        framework: 'Framework', view: 'View', preview: 'Preview', code: 'Code', theme: 'Theme', light: 'Light', dark: 'Dark',
        layer: 'Expressive layer', calm: 'Calm', expressive: 'Expressive', width: 'Width', full: 'Full', source: 'source',
        unavailable: 'The live example is not available because the example host is not configured. Set',
        unavailableTail: '{t.unavailableTail}',
    },
    vi: {
        framework: 'Framework', view: 'Chế độ xem', preview: 'Xem trước', code: 'Mã nguồn', theme: 'Giao diện', light: 'Sáng', dark: 'Tối',
        layer: 'Lớp expressive', calm: 'Calm', expressive: 'Expressive', width: 'Chiều rộng', full: 'Đầy đủ', source: 'mã nguồn',
        unavailable: 'Không hiển thị được ví dụ trực tiếp vì chưa cấu hình địa chỉ máy chủ ví dụ. Hãy đặt',
        unavailableTail: 'thành địa chỉ của example harness.',
    },
}

// Where the example harness (ispa-element/apps/docs, built as a static site) is served. Empty means not configured.
const examplesBase = (process.env.NEXT_PUBLIC_ELEMENT_EXAMPLES_URL ?? '').replace(/\/$/, '')

function frameUrl(framework: Framework, id: string, name: string, theme: string, expressive: boolean) {
    const query = new URLSearchParams({ theme })
    if (expressive) {
        query.set('motion', 'expressive')
        query.set('look', 'expressive')
    }
    // The harness URL scheme is fixed, because the quality gate depends on it: /?example=<id>/<name>&theme=...
    // The slash stays literal, which URLSearchParams would encode.
    return framework === 'vue'
        ? `${examplesBase}/?example=${id}/${name}&${query}`
        : `${examplesBase}/blade/${id}/${name}.html?${query}`
}

const buttonClass = (active: boolean) =>
    clsx(
        'rounded-md px-2.5 py-1 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
        active
            ? 'bg-sky-500 text-white'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700/60'
    )

function Segment<T extends string>({
    label,
    value,
    options,
    onChange,
}: {
    label: string
    value: T
    options: { value: T; label: string }[]
    onChange: (value: T) => void
}) {
    return (
        <div role="group" aria-label={label} className="flex items-center gap-0.5 rounded-lg bg-slate-50 p-0.5 dark:bg-slate-800">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={value === option.value}
                    onClick={() => onChange(option.value)}
                    className={buttonClass(value === option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}

export function ExampleFrame({
    id,
    name,
    vue,
    blade,
}: {
    id: string
    name: string
    vue?: string
    blade?: string
}) {
    const frameworks = ([vue ? 'vue' : null, blade ? 'blade' : null].filter(Boolean) as Framework[])
    const { resolvedTheme } = useTheme()
    const [framework, setFramework] = useState<Framework>(frameworks[0])
    const [view, setView] = useState<'preview' | 'code'>('preview')
    const [theme, setTheme] = useState<'light' | 'dark'>('light')
    const [expressive, setExpressive] = useState(false)
    const [narrow, setNarrow] = useState(false)
    const headingId = useId()
    const t = ui[resolveLocaleFromPathname(usePathname() ?? '/').locale === 'vi' ? 'vi' : 'en']

    // Start from the theme of the site; the toggle overrides it for this example only.
    useEffect(() => {
        setTheme(resolvedTheme === 'dark' ? 'dark' : 'light')
    }, [resolvedTheme])

    const source = framework === 'vue' ? vue : blade
    const title = name.replace(/-/g, ' ')

    return (
        <figure
            aria-labelledby={headingId}
            className="not-prose my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
        >
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                <figcaption id={headingId} className="mr-auto text-sm font-medium capitalize text-slate-700 dark:text-slate-200">
                    {title}
                </figcaption>
                {frameworks.length > 1 && (
                    <Segment
                        label={t.framework}
                        value={framework}
                        onChange={setFramework}
                        options={[
                            { value: 'vue', label: 'Vue' },
                            { value: 'blade', label: 'Blade + Alpine' },
                        ]}
                    />
                )}
                <Segment
                    label={t.view}
                    value={view}
                    onChange={setView}
                    options={[
                        { value: 'preview', label: t.preview },
                        { value: 'code', label: t.code },
                    ]}
                />
            </div>

            {view === 'preview' ? (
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
                    </div>
                    {examplesBase ? (
                        <div className="overflow-x-auto bg-slate-100 dark:bg-slate-950">
                            <iframe
                                key={framework}
                                title={`${title} (${framework})`}
                                src={frameUrl(framework, id, name, theme, expressive)}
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
                <Highlight code={(source ?? '').trimEnd()} language="markup" theme={{ plain: {}, styles: [] }}>
                    {({ className, style, tokens, getTokenProps }) => (
                        <pre
                            tabIndex={0}
                            aria-label={`${framework === 'vue' ? 'Vue' : 'Blade'} ${t.source}`}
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
