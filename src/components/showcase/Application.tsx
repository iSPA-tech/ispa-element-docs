import Image, { type StaticImageData } from 'next/image'
import { WarmLink as Link } from '@/components/WarmLink'

import coursesDark from '@/images/showcase/courses-dark.webp'
import coursesLight from '@/images/showcase/courses-light.webp'
import projectsDark from '@/images/showcase/projects-dark.webp'
import projectsLight from '@/images/showcase/projects-light.webp'
import libraryDark from '@/images/home/library-dark.webp'
import libraryLight from '@/images/home/library-light.webp'
import { getApplication } from '@/lib/content/showcase.mjs'
import { localizeContentHref, type SiteLocale } from '@/lib/site-locale'

const pictures: Record<string, { light: StaticImageData; dark: StaticImageData }> = {
    library: { light: libraryLight, dark: libraryDark },
    projects: { light: projectsLight, dark: projectsDark },
    courses: { light: coursesLight, dark: coursesDark },
}

const ui = {
    en: {
        kind: 'Kind',
        live: 'Live demonstration. A static page without a server; your changes stay in your browser.',
        local: 'Reference application. It is not online; you run it on your own computer.',
        madeWith: 'Made with',
        version: 'iSPA Element {version}',
        components: 'Components in use',
        begin: 'Begin your own',
        starter: '{name} starter',
        tutorial: 'Tutorial, step by step',
        open: 'Open the application',
        about: 'Screens, code and limits',
        source: 'Source code',
    },
    vi: {
        kind: 'Loại',
        live: 'Bản dùng thử trực tuyến. Đây là trang tĩnh, không có server; thay đổi của bạn chỉ lưu trong trình duyệt.',
        local: 'Ứng dụng tham khảo. Ứng dụng không chạy trực tuyến, bạn cần chạy trên máy của mình.',
        madeWith: 'Công nghệ',
        version: 'iSPA Element {version}',
        components: 'Component đã dùng',
        begin: 'Bắt đầu dự án của bạn',
        starter: 'Starter kit {name}',
        tutorial: 'Hướng dẫn từng bước',
        open: 'Mở ứng dụng',
        about: 'Màn hình, mã nguồn và giới hạn',
        source: 'Mã nguồn',
    },
    es: {
        kind: 'Tipo',
        live: 'Demostración en línea. Es una página estática sin servidor; tus cambios se quedan en tu navegador.',
        local: 'Aplicación de referencia. No está en línea; la ejecutas en tu propio equipo.',
        madeWith: 'Hecha con',
        version: 'iSPA Element {version}',
        components: 'Componentes que usa',
        begin: 'Empieza la tuya',
        starter: 'Proyecto inicial de {name}',
        tutorial: 'Tutorial paso a paso',
        open: 'Abrir la aplicación',
        about: 'Pantallas, código y límites',
        source: 'Código fuente',
    },
}

const focus =
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:focus-visible:outline-sky-400'
const link = `rounded-sm font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:decoration-sky-400 ${focus}`
const primary = `inline-flex items-center rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold leading-5 text-white hover:bg-sky-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 ${focus}`

/**
 * The picture, the facts and the ways into one application of the showcase.
 * `brief` is for the list of all applications: it leads to the page about the application, which has the rest.
 */
export function Application({ id, alt, brief, locale = 'en' }: { id: string; alt: string; brief?: boolean; locale?: SiteLocale }) {
    const t = ui[locale]
    const application = getApplication(id)
    const { light, dark } = pictures[id]
    const picture = 'h-auto w-full rounded-lg ring-1 ring-slate-900/10 dark:ring-white/10'
    const sizes = '(min-width: 1280px) 48rem, 100vw'
    const row = 'grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]'
    const term = 'font-medium text-slate-900 dark:text-white'

    return (
        <div className="not-prose my-8">
            {/* The browser does not load the picture that is not shown. */}
            <Image src={light} alt={alt} sizes={sizes} className={`${picture} dark:hidden`} />
            <Image src={dark} alt={alt} sizes={sizes} className={`${picture} hidden dark:block`} />

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm leading-6">
                {application.online && (
                    // A plain link: the application is no page of this site.
                    <a href={application.online} className={primary}>
                        {t.open}
                        <span className="sr-only">: {application.name}</span>
                    </a>
                )}
                {brief && (
                    <Link href={localizeContentHref(`/showcase/${id}`, locale)} className={application.online ? link : primary}>
                        {t.about}
                        <span className="sr-only">: {application.name}</span>
                    </Link>
                )}
                <a href={application.source} className={link}>
                    {t.source}
                    <span className="sr-only">: {application.name}</span>
                </a>
            </div>

            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm leading-6 text-slate-600 dark:divide-slate-700/70 dark:border-slate-700/70 dark:text-slate-300">
                <div className={row}>
                    <dt className={term}>{t.kind}</dt>
                    <dd>{application.online ? t.live : t.local}</dd>
                </div>
                <div className={row}>
                    <dt className={term}>{t.madeWith}</dt>
                    <dd>
                        {application.madeWith}, {t.version.replace('{version}', application.element)}
                    </dd>
                </div>
                {!brief && (
                    <>
                        <div className={row}>
                            <dt className={term}>{t.components}</dt>
                            <dd className="flex flex-wrap gap-x-4 gap-y-1">
                                {application.components.map((component: { id: string; title: string }) => (
                                    <Link key={component.id} href={localizeContentHref(`/components/${component.id}`, locale)} className={link}>
                                        {component.title}
                                    </Link>
                                ))}
                            </dd>
                        </div>
                        <div className={row}>
                            <dt className={term}>{t.begin}</dt>
                            <dd className="flex flex-wrap gap-x-6 gap-y-1">
                                <a href={application.starter.href} className={link}>
                                    {t.starter.replace('{name}', application.starter.label)}
                                </a>
                                <Link href={localizeContentHref(application.guide, locale)} className={link}>
                                    {t.tutorial}
                                </Link>
                            </dd>
                        </div>
                    </>
                )}
            </dl>
        </div>
    )
}
