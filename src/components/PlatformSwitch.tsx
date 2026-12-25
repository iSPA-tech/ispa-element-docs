'use client'

import { usePathname } from 'next/navigation'

import { choosePlatform, usePlatform, type Platform } from '@/components/platform'
import { Segment } from '@/components/Segment'
import { platforms } from '@/lib/content/platforms.mjs'
import { resolveLocaleFromPathname } from '@/lib/site-locale'

const ui = {
    en: {
        platform: 'Platform',
        layout: 'Classes such as space-y-6 and p-6 in these samples are Tailwind classes for the layout of the example. The components do not need them.',
        astro: 'The preview shows the plain HTML page of the example: the Astro components write the same elements.',
    },
    vi: {
        platform: 'Nền tảng',
        layout: 'Các class như space-y-6 và p-6 trong mã mẫu là class Tailwind dùng để sắp xếp trang ví dụ. Component không cần các class này.',
        astro: 'Phần xem trước là trang HTML thuần của cùng ví dụ, vì các component Astro tạo ra cùng những phần tử đó.',
    },
}

export function PlatformSwitch({ available }: { available: Platform[] }) {
    const platform = usePlatform(available)
    const t = ui[resolveLocaleFromPathname(usePathname() ?? '/').locale === 'vi' ? 'vi' : 'en']
    // The Vue and the Blade components are made of Tailwind classes themselves.
    const compiled = platform !== 'vue' && platform !== 'blade'

    return (
        <div className="not-prose my-6">
            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{t.platform}</span>
                <Segment
                    label={t.platform}
                    value={platform}
                    onChange={choosePlatform}
                    options={available.map((value) => ({ value, label: platforms[value].label }))}
                />
            </div>
            {compiled && (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {t.layout}
                    {platform === 'astro' && ` ${t.astro}`}
                </p>
            )}
        </div>
    )
}
