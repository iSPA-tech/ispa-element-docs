'use client'

import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useTheme } from 'next-themes'
import clsx from 'clsx'

import { CodeBlock } from '@/components/CodeBlock'
import { PreviewLabel } from '@/components/PreviewLabel'
import { messages } from '@/components/playground/messages'
import { Segment } from '@/components/Segment'
import {
    codeOf,
    definitionOf,
    definitions,
    effective,
    frameworks,
    isAbsent,
    read,
    write,
    type Control,
    type Framework,
    type State,
    type Value,
} from '@/generated/playground/definitions'
import { resolveLocaleFromPathname, withLocale } from '@/lib/site-locale'

const names: Record<Framework, string> = { vue: 'Vue', react: 'React', blade: 'Blade' }
const fieldClass =
    'block w-full rounded-md border border-slate-300 bg-white py-1.5 pl-2.5 pr-8 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white'

/** The registry writes names between backticks. */
function Note({ text }: { text: string }) {
    return (
        <span lang="en">
            {text.split('`').map((part, index) => (index % 2 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>))}
        </span>
    )
}

export function Panel() {
    const query = useSearchParams()
    const [state, setState] = useState(() => read(new URLSearchParams(window.location.search)))
    // A link to this page changes the address too. `query` can be a step behind quick changes; the address itself is not.
    useEffect(() => setState(read(new URLSearchParams(window.location.search))), [query])
    const { component, framework, values } = state
    const { resolvedTheme } = useTheme()
    const theme = state.theme ?? (resolvedTheme === 'dark' ? 'dark' : 'light')
    const pathname = usePathname() ?? '/'
    const { locale } = resolveLocaleFromPathname(pathname)
    const t = messages[locale]
    const id = useId()
    const frame = useRef<HTMLIFrameElement>(null)

    // The address keeps the choice, so that it can be shared. It is not a new page in the history.
    function change(next: Partial<State>) {
        // Through `read`, which completes the values of another component.
        const text = write({ ...state, ...next }).toString()
        setState(read(new URLSearchParams(text)))
        window.history.replaceState(null, '', text ? `?${text}` : pathname)
    }

    // The preview starts from its own address and then hears of every change, so an open dialog stays open.
    const shown = write({ ...state, theme }).toString()
    const first = useRef({ framework, address: shown })
    if (first.current.framework !== framework) first.current = { framework, address: shown }
    const tell = useCallback(() => frame.current?.contentWindow?.postMessage({ playground: shown }, window.location.origin), [shown])
    useEffect(tell, [tell])

    const now = effective(component, framework, values)
    const live = framework !== 'blade'
    const status = component.notes?.[framework]
    const changed = component.controls.some((control) => values[control.id] !== control.values[0]) || state.theme !== null

    return (
        // Spanish and Vietnamese controls can stand on a page that is still in English.
        <div lang={locale} className="not-prose my-6">
            <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
                <label className="block w-44">
                    <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">{t.component}</span>
                    <select
                        value={component.id}
                        onChange={(event) => change({ component: definitionOf(event.target.value), values: {} })}
                        className={fieldClass}
                    >
                        {definitions.map((one) => (
                            <option key={one.id} value={one.id}>
                                {one.title}
                            </option>
                        ))}
                    </select>
                </label>
                <div>
                    <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">{t.framework}</span>
                    <Segment
                        label={t.framework}
                        value={framework}
                        onChange={(value) => change({ framework: value })}
                        options={frameworks.map((value) => ({ value, label: names[value] }))}
                    />
                </div>
                <div className="sm:ml-auto">
                    <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">{t.theme}</span>
                    <Segment
                        label={t.theme}
                        value={theme}
                        onChange={(value) => change({ theme: value })}
                        options={[
                            { value: 'light', label: t.light },
                            { value: 'dark', label: t.dark },
                        ]}
                    />
                </div>
            </div>

            <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
                <div className="min-w-0">
                    <iframe
                        // A new frame in place of a new address in the old one, which would be a step in the history.
                        key={framework}
                        ref={frame}
                        title={t.preview(component.title, names[framework])}
                        src={`/showcase/playground/${framework}.html?${first.current.address}`}
                        onLoad={tell}
                        className={clsx('block w-full rounded-xl border border-slate-200 dark:border-slate-700', component.place === 'center' ? 'h-64' : 'h-[26rem]')}
                    />
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                        <PreviewLabel live={live} text={live ? t.live : t.example} />
                        {live ? t.liveHint(names[framework]) : t.exampleHint}
                    </p>
                    {status && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            {status.status === 'missing' ? t.missing(component.title, names[framework]) : t.unverified(names[framework])}{' '}
                            <Note text={status.note} />.
                        </p>
                    )}
                </div>

                <section aria-labelledby={`${id}-props`} className="lg:row-span-2">
                    <div className="flex items-center justify-between">
                        <h2 id={`${id}-props`} className="text-sm font-semibold text-slate-900 dark:text-white">
                            {t.props}
                        </h2>
                        <button
                            type="button"
                            aria-disabled={!changed}
                            onClick={() => changed && change({ values: {}, theme: null })}
                            className="rounded-md px-2 py-1 text-xs font-medium text-sky-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 aria-disabled:cursor-default aria-disabled:text-slate-500 aria-disabled:hover:bg-transparent dark:text-sky-400 dark:hover:bg-slate-800 dark:aria-disabled:text-slate-400"
                        >
                            {t.reset}
                        </button>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                        {component.controls.map((control) => (
                            <ControlField
                                key={control.id}
                                control={control}
                                framework={framework}
                                value={values[control.id]}
                                shown={now[control.id]}
                                onChange={(value) => change({ values: { ...values, [control.id]: value } })}
                                t={t}
                            />
                        ))}
                    </div>
                    <Link
                        href={withLocale(`/components/${component.id}`, locale)}
                        className="mt-6 inline-block rounded-sm text-sm font-medium text-sky-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400"
                    >
                        {t.documentation(component.title)}
                    </Link>
                </section>

                <CodeBlock
                    title={`${t.code} · ${names[framework]}`}
                    code={codeOf(component, framework, values)}
                    language={framework === 'react' ? 'tsx' : 'markup'}
                />
            </div>
        </div>
    )
}

function ControlField({
    control,
    framework,
    value,
    shown,
    onChange,
    t,
}: {
    control: Control
    framework: Framework
    /** What the address says, and what the framework makes of it. */
    value: Value
    shown: Value
    onChange: (value: Value) => void
    t: (typeof messages)['en']
}) {
    const id = useId()
    const spelling = control.in[framework]
    const framed = names[framework]

    if (isAbsent(spelling)) {
        return (
            <div className="text-sm">
                <p className="font-mono text-slate-500 line-through decoration-slate-400 dark:text-slate-400">{control.id}</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {t.unsupported(framed)} {spelling.note && <Note text={spelling.note} />}
                </p>
            </div>
        )
    }

    const hint = [
        value !== shown && t.fallback(String(value), framed),
        value === shown && spelling.without && t.unsupportedValues(framed, spelling.without.join(', ')),
    ].filter(Boolean)
    const described = hint.length || spelling.note ? `${id}-hint` : undefined

    return (
        <div className="text-sm">
            {typeof control.values[0] === 'boolean' ? (
                <label className="flex min-h-6 items-center gap-2 font-mono text-slate-800 dark:text-slate-200">
                    <input
                        type="checkbox"
                        checked={shown === true}
                        aria-describedby={described}
                        onChange={(event) => onChange(event.target.checked)}
                        className="h-4 w-4 accent-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    />
                    {spelling.name}
                </label>
            ) : (
                <>
                    <label htmlFor={id} className="mb-1 block font-mono text-slate-800 dark:text-slate-200">
                        {spelling.name}
                    </label>
                    <select id={id} value={String(shown)} aria-describedby={described} onChange={(event) => onChange(event.target.value)} className={fieldClass}>
                        {control.values.map((option, index) => (
                            <option key={String(option)} value={String(option)} disabled={spelling.without?.includes(String(option))}>
                                {option === '' ? t.notSet : `${option}${index === 0 && option !== 'default' ? ` (${t.default})` : ''}`}
                            </option>
                        ))}
                    </select>
                </>
            )}
            {described && (
                <p id={described} className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {hint.join(' ')} {spelling.note && <Note text={spelling.note} />}
                </p>
            )}
        </div>
    )
}
