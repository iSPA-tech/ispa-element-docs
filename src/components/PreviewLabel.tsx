/** Says whether a preview is the running component or a prepared page. */
export function PreviewLabel({ live, text }: { live: boolean; text: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 dark:bg-slate-700/60 dark:text-slate-200">
            <svg aria-hidden="true" viewBox="0 0 8 8" className={live ? 'h-2 w-2 fill-green-500' : 'h-2 w-2 fill-none stroke-slate-500 stroke-2 dark:stroke-slate-300'}>
                <circle cx="4" cy="4" r="3" />
            </svg>
            {text}
        </span>
    )
}
