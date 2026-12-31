/** A short film of an application, without sound. Nothing but the poster is loaded before a person presses play. */
export function Walkthrough({ name, label, caption }: { name: string; label: string; caption?: string }) {
    const file = `/media/${name}`

    return (
        <figure className="not-prose my-8">
            <video
                controls
                muted
                playsInline
                preload="none"
                width={1280}
                height={800}
                poster={`${file}-poster.webp`}
                aria-label={label}
                className="h-auto w-full rounded-lg bg-slate-100 ring-1 ring-slate-900/10 dark:bg-slate-800 dark:ring-white/10"
            >
                <source src={`${file}.webm`} type="video/webm" />
                <source src={`${file}.mp4`} type="video/mp4" />
                <a href={`${file}.mp4`}>{label}</a>
            </video>
            {caption && <figcaption className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{caption}</figcaption>}
        </figure>
    )
}
