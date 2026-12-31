// Text logo: a square mark and the product name. Colours follow the theme through currentColor.
export function Logo({ className }: { className?: string }) {
    return (
        <span className={className ?? 'flex items-center gap-2.5 text-slate-900 max-[379px]:gap-1 dark:text-white'}>
            <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 flex-none max-[379px]:h-7 max-[379px]:w-7">
                <rect width="32" height="32" rx="8" className="fill-sky-500" />
                <path d="M9 10h14M9 16h10M9 22h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="font-display text-lg tracking-tight max-[379px]:text-base">
                iSPA <span className="text-sky-700 dark:text-sky-500">Element</span>
            </span>
        </span>
    )
}
