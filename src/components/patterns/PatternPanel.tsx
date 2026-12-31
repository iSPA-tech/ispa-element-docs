'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'

import { CodeBlock } from '@/components/CodeBlock'
import { frameworkNames, type PatternFramework, type PatternFrameworks } from '@/components/patterns/Pattern'
import { PreviewLabel } from '@/components/PreviewLabel'
import { Segment } from '@/components/Segment'
import { resolveLocaleFromPathname, withLocale } from '@/lib/site-locale'

const ui = {
    en: {
        framework: 'Framework', theme: 'Theme', light: 'Light', dark: 'Dark', live: 'Live', example: 'Example',
        liveHint: 'It runs here, with an invented backend.', exampleHint: 'PHP rendered this page beforehand. There is no server behind it.',
        preview: (title: string, framework: string) => `Preview: ${title}, ${framework}`, tab: 'Open in a new tab',
        use: 'The file has no data of its own: the page around it passes the data, and the functions that load and save, as props. Its layout uses classes of Tailwind CSS.', useBlade: 'The view shows what your controller passes to it. Its layout uses classes of Tailwind CSS.', parent: 'See what this preview passes to it.',
        version: (version: string) => `Tested with iSPA Element ${version}.`, components: 'Components:', loading: 'The source is loading.', failed: 'The source did not load.', retry: 'Try again',
    },
    vi: {
        framework: 'Framework', theme: 'Giao diện', light: 'Sáng', dark: 'Tối', live: 'Trực tiếp', example: 'Ví dụ',
        liveHint: 'Mẫu đang chạy tại đây, với backend giả lập.', exampleHint: 'PHP đã dựng sẵn trang này, phía sau không có server.',
        preview: (title: string, framework: string) => `Xem trước: ${title}, ${framework}`, tab: 'Mở trong thẻ mới',
        use: 'File này không tự có dữ liệu. Trang chứa nó phải truyền dữ liệu cùng các hàm tải và lưu qua props. Bố cục dùng class của Tailwind CSS.', useBlade: 'View này hiển thị dữ liệu do controller của bạn truyền vào. Bố cục dùng class của Tailwind CSS.', parent: 'Xem phần dữ liệu và hàm mà bản xem trước truyền vào.',
        version: (version: string) => `Đã kiểm thử với iSPA Element ${version}.`, components: 'Component sử dụng:', loading: 'Đang tải mã nguồn.', failed: 'Không tải được mã nguồn.', retry: 'Thử lại',
    },
    es: {
        framework: 'Framework', theme: 'Tema', light: 'Claro', dark: 'Oscuro', live: 'En vivo', example: 'Ejemplo',
        liveHint: 'Se ejecuta aquí, con un backend inventado.', exampleHint: 'PHP generó esta página de antemano. No hay ningún servidor detrás.',
        preview: (title: string, framework: string) => `Vista previa: ${title}, ${framework}`, tab: 'Abrir en una pestaña nueva',
        use: 'El archivo no tiene datos propios: la página que lo contiene le pasa como props los datos y las funciones que cargan y guardan. Su diseño usa clases de Tailwind CSS.', useBlade: 'La vista muestra lo que le pasa tu controlador. Su diseño usa clases de Tailwind CSS.', parent: 'Mira qué le pasa esta vista previa.',
        version: (version: string) => `Probado con iSPA Element ${version}.`, components: 'Componentes:', loading: 'El código se está cargando.', failed: 'No se pudo cargar el código.', retry: 'Reintentar',
    },
}

type Sources = Partial<Record<PatternFramework, { name: string; code: string }[]>>
const linkClass =
    'rounded-sm text-sky-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400'

export function PatternPanel({ id, title, version, frameworks, without, first }: { first?: PatternFramework; id: string; title: string; version: string; frameworks: PatternFrameworks; without: string[] }) {
    const names = Object.keys(frameworks) as PatternFramework[]
    const [framework, setFramework] = useState(first && names.includes(first) ? first : names[0])
    const { resolvedTheme } = useTheme()
    const [chosenTheme, setTheme] = useState<'light' | 'dark'>()
    const theme = chosenTheme ?? (resolvedTheme === 'dark' ? 'dark' : 'light')
    const [sources, setSources] = useState<Sources | 'failed'>()
    const [attempt, setAttempt] = useState(0)
    const { locale } = resolveLocaleFromPathname(usePathname() ?? '/')
    const t = ui[locale]

    useEffect(() => {
        const controller = new AbortController()
        setSources(undefined)
        fetch(`/showcase/patterns/sources/${id}.json`, { signal: controller.signal })
            .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
            .then(setSources)
            .catch(() => !controller.signal.aborted && setSources('failed'))
        return () => controller.abort()
    }, [id, attempt])

    const { live, preview, components } = frameworks[framework]!
    const address = `/showcase/patterns/${preview}${theme === 'dark' ? `${preview.includes('?') ? '&' : '?'}dark` : ''}`

    return (
        <div className="not-prose" lang={locale}>
            <div className="mb-3 flex flex-wrap items-center gap-3">
                {names.length > 1 && (
                    <Segment label={t.framework} value={framework} onChange={setFramework} options={names.map((name) => ({ value: name, label: frameworkNames[name] }))} />
                )}
                <Segment
                    label={t.theme}
                    value={theme}
                    onChange={setTheme}
                    options={[
                        { value: 'light', label: t.light },
                        { value: 'dark', label: t.dark },
                    ]}
                />
                <a href={address} target="_blank" rel="noopener" className={`${linkClass} ml-auto text-sm`}>
                    {t.tab}
                </a>
            </div>
            <iframe
                key={address}
                title={t.preview(title, frameworkNames[framework])}
                src={address}
                className="block h-[32rem] w-full resize-y rounded-xl border border-slate-200 dark:border-slate-700"
            />
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <PreviewLabel live={live} text={live ? t.live : t.example} />
                {live ? t.liveHint : t.exampleHint}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {framework === 'blade' ? t.useBlade : t.use}{' '}
                {framework !== 'blade' && (
                    <a href="https://github.com/iSPA-tech/ispa-element/blob/main/examples/patterns/src/demos.ts" className={linkClass}>
                        {t.parent}
                    </a>
                )}
            </p>
            <div className="mt-4 space-y-4">
                {sources === undefined && <p className="text-sm text-slate-600 dark:text-slate-400">{t.loading}</p>}
                {sources === 'failed' && (
                    <p role="alert" className="text-sm text-slate-700 dark:text-slate-300">
                        {t.failed}{' '}
                        <button type="button" onClick={() => setAttempt(attempt + 1)} className={linkClass}>
                            {t.retry}
                        </button>
                    </p>
                )}
                {typeof sources === 'object' &&
                    sources[framework]?.map((file) => <CodeBlock key={file.name} title={file.name} code={file.code} language={framework === 'react' ? 'tsx' : 'markup'} />)}
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                {t.version(version)}
                {components.length > 0 && (
                    <>
                        {' '}
                        {t.components}{' '}
                        {components.map((component, index) => (
                            <span key={component}>
                                {index > 0 && ', '}
                                <Link href={withLocale(`/components/${component}`, locale)} className={linkClass}>
                                    {component}
                                </Link>
                            </span>
                        ))}
                        .
                    </>
                )}{' '}
                <span lang="en">{without.join(' ')}</span>
            </p>
        </div>
    )
}
