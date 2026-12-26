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
        'react-native': 'The preview is a picture of the example in the iPhone simulator. The tables below use the names of the contract. The types of the package have the exact props.',
        flutter: 'The preview is a picture of the example, drawn by Flutter at a width of 390. The tables below use the names of the contract. The API reference on pub.dev has the exact parameters.',
    },
    vi: {
        platform: 'Nền tảng',
        layout: 'Các class như space-y-6 và p-6 trong mã mẫu là class Tailwind dùng để sắp xếp trang ví dụ. Component không cần các class này.',
        astro: 'Phần xem trước là trang HTML thuần của cùng ví dụ, vì các component Astro tạo ra cùng những phần tử đó.',
        'react-native': 'Phần xem trước là ảnh chụp ví dụ trên trình giả lập iPhone. Các bảng bên dưới dùng tên trong contract; kiểu TypeScript của package liệt kê chính xác từng prop.',
        flutter: 'Phần xem trước là ảnh của ví dụ, do Flutter vẽ ở chiều rộng 390. Các bảng bên dưới dùng tên trong contract; trang API trên pub.dev liệt kê chính xác từng tham số.',
    },
}

export function PlatformSwitch({ available }: { available: Platform[] }) {
    const platform = usePlatform(available)
    const t = ui[resolveLocaleFromPathname(usePathname() ?? '/').locale === 'vi' ? 'vi' : 'en']
    const native = platform === 'react-native' || platform === 'flutter'
    // The Vue and the Blade components are made of Tailwind classes themselves.
    const compiled = !native && platform !== 'vue' && platform !== 'blade'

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
            {(compiled || native) && (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {native ? t[platform] : t.layout}
                    {platform === 'astro' && ` ${t.astro}`}
                </p>
            )}
        </div>
    )
}
