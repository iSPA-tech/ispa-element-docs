import { type SiteLocale, translationNotes } from '@/lib/site-locale'

/** One line under a translated page: how the translation was made, and where to report an error. */
export function TranslationNote({ locale }: { locale: SiteLocale }) {
    const note = translationNotes[locale]
    if (!note) return null

    return (
        <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
            {note.text}{' '}
            <a
                href={note.href}
                className="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200"
            >
                {note.linkLabel}
            </a>
            .
        </p>
    )
}
