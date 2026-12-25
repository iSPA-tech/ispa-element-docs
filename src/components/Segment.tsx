import clsx from 'clsx'

const buttonClass = (active: boolean) =>
    clsx(
        'rounded-md px-2.5 py-1 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
        active
            ? 'bg-sky-500 text-white'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700/60'
    )

export function Segment<T extends string>({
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
        <div
            role="group"
            aria-label={label}
            className="flex flex-wrap items-center gap-0.5 rounded-lg bg-slate-50 p-0.5 dark:bg-slate-800"
        >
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
