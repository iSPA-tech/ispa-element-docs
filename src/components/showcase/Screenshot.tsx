import Image, { type StaticImageData } from 'next/image'

import coursesEnrol from '@/images/showcase/courses-enrol.webp'
import coursesError from '@/images/showcase/courses-error.webp'
import coursesList from '@/images/showcase/courses-list.webp'
import coursesPhone from '@/images/showcase/courses-phone.webp'
import libraryLend from '@/images/showcase/library-lend.webp'
import libraryPhone from '@/images/showcase/library-phone.webp'
import projectsForm from '@/images/showcase/projects-form.webp'
import projectsPhone from '@/images/showcase/projects-phone.webp'
import starters from '@/images/showcase/starters.webp'

const pictures: Record<string, StaticImageData> = {
    'courses-enrol': coursesEnrol,
    'courses-error': coursesError,
    'courses-list': coursesList,
    'courses-phone': coursesPhone,
    'library-lend': libraryLend,
    'library-phone': libraryPhone,
    'projects-form': projectsForm,
    'projects-phone': projectsPhone,
    starters,
}

/** A picture of an application, taken from the running application. The phones bring frames of their own. */
export function Screenshot({ name, alt, caption }: { name: string; alt: string; caption?: string }) {
    const framed = name.endsWith('-phone')

    return (
        <figure className="not-prose my-8">
            <Image
                src={pictures[name]}
                alt={alt}
                sizes="(min-width: 1280px) 48rem, 100vw"
                className={framed ? 'h-auto w-full' : 'h-auto w-full rounded-lg ring-1 ring-slate-900/10 dark:ring-white/10'}
            />
            {caption && <figcaption className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{caption}</figcaption>}
        </figure>
    )
}
