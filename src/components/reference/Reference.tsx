'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { CodeBlock } from '@/components/CodeBlock'
import { choosePlatform, usePlatform, type Platform } from '@/components/platform'
import { Segment } from '@/components/Segment'
import { platforms } from '@/lib/content/platforms.mjs'
import { resolveLocaleFromPathname, withLocale } from '@/lib/site-locale'

type Row = { name: string; type: string; default?: string; required?: boolean; doc?: string }
type PerPlatform<T> = Partial<Record<Platform, T>>
type Part = 'props' | 'slots' | 'events' | 'methods'

const ui = {
    en: {
        platform: 'Platform',
        import: (name: string) => `Import in ${name}`,
        tag: (name: string) => `Tag in ${name}`,
        setup: 'Set up the package first:',
        plugin: (tag: string) => ['With the plugin registered, write ', tag, ' and leave this import out.'],
        works: (name: string) => `How it works in ${name}`,
        differs: (name: string) => `What is different in ${name}`,
        differsIntro: 'The guide on this page uses the names of Vue.',
        inGuide: 'In the guide',
        here: (name: string) => `In ${name}`,
        missing: 'Not available',
        name: 'Name',
        type: 'Type and description',
        default: 'Default',
        required: 'required',
        none: {
            props: (name: string) => `${name} has no props here. You set the component up with the classes and attributes of the examples.`,
            slots: (name: string) => `${name} has no slots here. The content is your own markup.`,
            events: (name: string) => `The component sends no events of its own in ${name}.`,
            methods: (name: string) => `The component offers no methods in ${name}.`,
        },
        types: 'Types',
        language: '',
    },
    vi: {
        platform: 'Nền tảng',
        import: (name: string) => `Import trong ${name}`,
        tag: (name: string) => `Thẻ trong ${name}`,
        setup: 'Cần cài đặt package trước:',
        plugin: (tag: string) => ['Nếu đã đăng ký plugin, bạn viết ', tag, ' và bỏ dòng import này.'],
        works: (name: string) => `Cách hoạt động trong ${name}`,
        differs: (name: string) => `Điểm khác biệt trong ${name}`,
        differsIntro: 'Phần hướng dẫn trên trang này dùng tên của Vue.',
        inGuide: 'Trong hướng dẫn',
        here: (name: string) => `Trong ${name}`,
        missing: 'Không có',
        name: 'Tên',
        type: 'Kiểu và mô tả',
        default: 'Mặc định',
        required: 'bắt buộc',
        none: {
            props: (name: string) => `Trong ${name}, component này không có prop. Bạn thiết lập bằng class và thuộc tính như trong ví dụ.`,
            slots: (name: string) => `Trong ${name}, component này không có slot. Nội dung là markup của bạn.`,
            events: (name: string) => `Trong ${name}, component này không phát event riêng.`,
            methods: (name: string) => `Trong ${name}, component này không có method.`,
        },
        types: 'Các kiểu dữ liệu',
        language: 'Mô tả lấy từ mã nguồn của package nên giữ nguyên tiếng Anh.',
    },
    es: {
        platform: 'Plataforma',
        import: (name: string) => `Importación en ${name}`,
        tag: (name: string) => `Etiqueta en ${name}`,
        setup: 'Configura antes el paquete:',
        plugin: (tag: string) => ['Si registraste el plugin, escribe ', tag, ' y omite esta importación.'],
        works: (name: string) => `Cómo funciona en ${name}`,
        differs: (name: string) => `Qué cambia en ${name}`,
        differsIntro: 'La guía de esta página usa los nombres de Vue.',
        inGuide: 'En la guía',
        here: (name: string) => `En ${name}`,
        missing: 'No disponible',
        name: 'Nombre',
        type: 'Tipo y descripción',
        default: 'Predeterminado',
        required: 'obligatorio',
        none: {
            props: (name: string) => `En ${name}, este componente no tiene props. Lo configuras con las clases y los atributos de los ejemplos.`,
            slots: (name: string) => `En ${name}, este componente no tiene slots. El contenido es tu propio marcado.`,
            events: (name: string) => `En ${name}, este componente no emite eventos propios.`,
            methods: (name: string) => `En ${name}, este componente no ofrece métodos.`,
        },
        types: 'Tipos',
        language: 'Las descripciones vienen del código fuente del paquete y están en inglés.',
    },
}

function useTexts() {
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')
    return { locale, t: ui[locale] }
}

const code = 'rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.8125rem] text-slate-800 [overflow-wrap:anywhere] dark:bg-slate-800 dark:text-slate-200'
const link =
    'rounded-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:decoration-sky-400/40'
const head = 'pb-2 pr-6 text-left font-medium text-slate-900 dark:text-white'

/** Text of the packages, in English, with its code in backticks. */
function Doc({ children }: { children: string }) {
    return (
        <span lang="en">
            {children.split('`').map((piece, index) => (index % 2 ? <code key={index} className={code}>{piece}</code> : <Fragment key={index}>{piece}</Fragment>))}
        </span>
    )
}

/** The line that brings the component into a file, on the chosen platform. */
export function ComponentUse({ id, entries, available }: { id: string; entries: PerPlatform<{ import: string | null; use: string }>; available: Platform[] }) {
    const platform = usePlatform(available)
    const { locale, t } = useTexts()
    const entry = entries[platform]
    if (!entry) return null
    const { label, href } = platforms[platform]

    return (
        <div className="not-prose my-6" lang={locale}>
            <CodeBlock title={(entry.import ? t.import : t.tag)(label)} code={entry.import ?? entry.use} language={entry.import ? 'tsx' : 'markup'} />
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {t.setup}{' '}
                <Link href={withLocale(href, locale)} className={link}>
                    {label}
                </Link>
                .{' '}
                {platform === 'vue' &&
                    entry.use.startsWith('<') &&
                    t.plugin(`<i-${id}>`).map((piece, index) => (index === 1 ? <code key={index} className={code}>{piece}</code> : piece))}
            </p>
        </div>
    )
}

type Notes = { doc: string[]; differences: { concept: string; from: string; to: string; note: string }[] }

/** The choice of the platform above the tables, and what the guide of the page does not say about this platform. */
export function ComponentNotes({ entries, available }: { entries: PerPlatform<Notes>; available: Platform[] }) {
    const platform = usePlatform(available)
    const { locale, t } = useTexts()
    const { label } = platforms[platform]
    const entry = entries[platform]

    return (
        <div className="not-prose text-sm leading-6" lang={locale}>
            <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-slate-700 dark:text-slate-200">{t.platform}</span>
                <Segment label={t.platform} value={platform} onChange={choosePlatform} options={available.map((value) => ({ value, label: platforms[value].label }))} />
            </div>
            {entry && t.language && <p className="mt-3 text-slate-600 dark:text-slate-400">{t.language}</p>}
            {entry && entry.doc.length > 0 && (
                <>
                    <h4 className="mt-6 font-display text-base text-slate-900 dark:text-white">{t.works(label)}</h4>
                    <div className="mt-2 space-y-3 text-slate-600 dark:text-slate-300">
                        {entry.doc.map((text) => (
                            <p key={text}>
                                <Doc>{text}</Doc>
                            </p>
                        ))}
                    </div>
                </>
            )}
            {entry && platform !== 'vue' && entry.differences.length > 0 && (
                <>
                    <h4 className="mt-6 font-display text-base text-slate-900 dark:text-white">{t.differs(label)}</h4>
                    <p className="mt-2 text-slate-600 dark:text-slate-300">{t.differsIntro}</p>
                    <table className="mt-3 w-full">
                        <thead className="max-sm:sr-only">
                            <tr className="border-b border-slate-300 dark:border-slate-600">
                                <th scope="col" className={head}>{t.inGuide}</th>
                                <th scope="col" className={head}>{t.here(label)}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entry.differences.map(({ concept, from, to, note }) => (
                                <tr key={concept} className="border-b border-slate-200 align-top dark:border-slate-700/70 max-sm:block max-sm:py-2">
                                    <td className="py-2 pr-6 max-sm:block max-sm:py-0.5 sm:w-2/5">
                                        <code className={code}>{from}</code>
                                        <span lang="en" className="block text-slate-600 dark:text-slate-400">{concept}</span>
                                    </td>
                                    <td className="py-2 max-sm:block max-sm:py-0.5">
                                        {to ? <code className={code}>{to}</code> : <span className="text-slate-900 dark:text-white">{t.missing}</span>}
                                        {note && <span className="block text-slate-600 dark:text-slate-400"><Doc>{note}</Doc></span>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
        </div>
    )
}

/** One table of names on the chosen platform. The phone packages are not in the registry: they keep the table of the contract. */
export function ComponentApi({
    part,
    entries,
    types,
    available,
    children,
}: {
    part: Part
    entries: PerPlatform<Row[]>
    types: PerPlatform<{ name: string; text: string }[]>
    available: Platform[]
    children?: React.ReactNode
}) {
    const platform = usePlatform(available)
    const { locale, t } = useTexts()
    const rows = entries[platform]
    if (!rows) return <>{children}</>
    const { label } = platforms[platform]
    if (rows.length === 0) return <p>{t.none[part](label)}</p>
    const withDefault = rows.some((row) => row.default !== undefined)
    const named = types[platform] ?? []

    return (
        <div className="not-prose mt-4 text-sm leading-6" lang={locale}>
            <table className="w-full">
                <thead className="max-sm:sr-only">
                    <tr className="border-b border-slate-300 dark:border-slate-600">
                        <th scope="col" className={head}>{t.name}</th>
                        <th scope="col" className={head}>{t.type}</th>
                        {withDefault && <th scope="col" className={head}>{t.default}</th>}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.name} className="border-b border-slate-200 align-top dark:border-slate-700/70 max-sm:block max-sm:py-2">
                            <td className="py-2 pr-6 max-sm:block max-sm:py-0.5 sm:w-[30%]">
                                <code className={`${code} font-medium`}>{row.name}</code>
                                {row.required && <span className="ml-2 text-xs text-slate-600 dark:text-slate-400">{t.required}</span>}
                            </td>
                            <td className="py-2 pr-6 max-sm:block max-sm:py-0.5">
                                {row.type && <code className="font-mono text-[0.8125rem] text-slate-700 [overflow-wrap:anywhere] dark:text-slate-300">{row.type}</code>}
                                {row.doc && <span className="block text-slate-600 dark:text-slate-400"><Doc>{row.doc}</Doc></span>}
                            </td>
                            {withDefault && (
                                <td className="py-2 max-sm:block max-sm:py-0.5 sm:w-[18%]">
                                    {row.default !== undefined && (
                                        <>
                                            <span aria-hidden="true" className="text-slate-600 dark:text-slate-400 sm:hidden">{t.default}: </span>
                                            <code className="font-mono text-[0.8125rem] text-slate-700 [overflow-wrap:anywhere] dark:text-slate-300">{row.default}</code>
                                        </>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
            {named.length > 0 && (
                <details className="mt-4">
                    <summary className="cursor-pointer rounded-sm font-medium text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-white">
                        {t.types} ({named.length})
                    </summary>
                    <dl className="mt-3 space-y-3">
                        {named.map(({ name, text }) => (
                            <div key={name}>
                                <dt><code className={`${code} font-medium`}>{name}</code></dt>
                                <dd className="mt-1 whitespace-pre-wrap font-mono text-[0.8125rem] text-slate-700 [overflow-wrap:anywhere] dark:text-slate-300">{text}</dd>
                            </div>
                        ))}
                    </dl>
                </details>
            )}
        </div>
    )
}
