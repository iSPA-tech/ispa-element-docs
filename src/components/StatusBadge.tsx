import clsx from 'clsx'

const styles: Record<string, string> = {
    stable: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20',
    beta: 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:ring-amber-400/20',
    planned: 'bg-slate-50 text-slate-600 ring-slate-500/20 dark:bg-slate-400/10 dark:text-slate-400 dark:ring-slate-400/20',
}

export function StatusBadge({ value, group }: { value: string; group?: string }) {
    return (
        <p className="not-prose flex flex-wrap items-center gap-2 text-sm">
            <span
                className={clsx(
                    'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset',
                    styles[value] ?? styles.planned
                )}
            >
                {value}
            </span>
            {group && <span className="text-slate-500 dark:text-slate-400">{group}</span>}
        </p>
    )
}
