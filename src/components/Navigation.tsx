import { WarmLink as Link } from '@/components/WarmLink'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import React, { Fragment, useEffect, useRef } from 'react'
import { useNavigation } from '@/app/providers'
import { resolveLocaleFromPathname } from '@/lib/site-locale'
import { findClosestNavigationLink, type Navigation as NavigationItem } from '@/lib/navigation'

function isLinkActive(item: NavigationItem, activeHref: string | null): boolean {
    if (!activeHref) {
        return false
    }

    if (item.href === activeHref) {
        return true
    }

    return (item.links ?? []).some((link) => isLinkActive(link, activeHref))
}

// `scrollIntoView` also scrolls the page itself, which would hide the top of the article behind the header.
// So only the box around the menu moves.
function scrollMenuTo(target: Element | null, block: 'start' | 'nearest') {
    let box = target?.parentElement
    while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) {
        box = box.parentElement
    }

    if (!target || !box) {
        return
    }

    let outer = box.getBoundingClientRect()
    let inner = target.getBoundingClientRect()

    if (block === 'start' || inner.top < outer.top) {
        box.scrollTop += inner.top - outer.top
    } else if (inner.bottom > outer.bottom) {
        box.scrollTop += inner.bottom - outer.bottom
    }
}

export function Navigation({
    className,
    onLinkClick,
}: {
    className?: string
    onLinkClick?: React.MouseEventHandler<HTMLAnchorElement>
}) {
    let pathname = usePathname()
    let { locale } = resolveLocaleFromPathname(pathname)
    let navigation = useNavigation(locale)
    let activeHref = findClosestNavigationLink(navigation, pathname)?.href ?? pathname
    let navRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        let nav = navRef.current

        if (!nav) {
            return
        }

        let activeGroup = nav.querySelector('[data-active-group="true"]')
        let activeSection = nav.querySelector('[data-active-section="true"]')
        let activeLink = nav.querySelector('[data-active-link="true"]')
        let frameId = requestAnimationFrame(() => {
            scrollMenuTo(activeGroup ?? activeSection, 'start')
            scrollMenuTo(activeLink, 'nearest')
        })

        return () => cancelAnimationFrame(frameId)
    }, [activeHref])

    return (
        <nav ref={navRef} className={clsx('text-base lg:text-sm', className)}>
            <ul role="list" className="space-y-9">
                {navigation.map((section) => {
                    let sectionIsActive = isLinkActive(section, activeHref)

                    return (
                        <li
                            key={section.title}
                            data-active-section={sectionIsActive ? 'true' : undefined}
                        >
                            <h2 className="font-display font-medium text-slate-900 dark:text-white">
                                {section.title}
                            </h2>
                            <ul
                                role="list"
                                className="mt-2 space-y-2 border-l-2 border-slate-100 dark:border-slate-800 lg:mt-4 lg:space-y-4 lg:border-slate-200"
                            >
                                {(section?.links || []).map((link, index) => {
                                    let linkIsActive = isLinkActive(link, activeHref)

                                    return (
                                        <Fragment key={index}>
                                            {link.links ? (
                                                <Fragment>
                                                    <li
                                                        className="relative"
                                                        data-active-group={linkIsActive ? 'true' : undefined}
                                                    >
                                                        {link.href && (
                                                            <Link
                                                                href={link.href}
                                                                onClick={onLinkClick}
                                                                data-active-link={link.href === activeHref ? 'true' : undefined}
                                                                className={clsx(
                                                                    'block w-full pl-3.5 before:pointer-events-none before:absolute before:-left-1 before:top-3 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full',
                                                                    linkIsActive
                                                                        ? 'font-semibold text-sky-700 before:bg-sky-500 dark:text-sky-400'
                                                                        : 'text-slate-500 before:hidden before:bg-slate-300 hover:text-slate-600 hover:before:block dark:text-slate-400 dark:before:bg-slate-700 dark:hover:text-slate-300'
                                                                )}
                                                            >
                                                                {link.title}
                                                            </Link>
                                                        )}
                                                        <ul
                                                            role="list"
                                                            className="ml-3 space-y-2 border-l-2 border-slate-100 dark:border-slate-800 lg:mt-4 lg:border-slate-200"
                                                        >
                                                            {link.links.map((l: NavigationItem, lIndex) => (
                                                                <Fragment key={lIndex}>
                                                                    <li className="relative">
                                                                        {l.href && (
                                                                            <Link
                                                                                href={l.href}
                                                                                onClick={onLinkClick}
                                                                                data-active-link={l.href === activeHref ? 'true' : undefined}
                                                                                className={clsx(
                                                                                    'block w-full pl-3.5 before:pointer-events-none before:absolute before:-left-1 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full',
                                                                                    l.href === activeHref
                                                                                        ? 'font-semibold text-sky-700 before:bg-sky-500 dark:text-sky-400'
                                                                                        : 'text-slate-500 before:hidden before:bg-slate-300 hover:text-slate-600 hover:before:block dark:text-slate-400 dark:before:bg-slate-700 dark:hover:text-slate-300'
                                                                                )}
                                                                            >
                                                                                {l.title}
                                                                            </Link>
                                                                        )}
                                                                    </li>
                                                                </Fragment>
                                                            ))}
                                                        </ul>
                                                    </li>
                                                </Fragment>
                                            ) : (
                                                <Fragment>
                                                    <li className="relative">
                                                        {link.href && (
                                                            <Link
                                                                href={link.href}
                                                                onClick={onLinkClick}
                                                                data-active-link={link.href === activeHref ? 'true' : undefined}
                                                                className={clsx(
                                                                    'block w-full pl-3.5 before:pointer-events-none before:absolute before:-left-1 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full',
                                                                    link.href === activeHref
                                                                        ? 'font-semibold text-sky-700 before:bg-sky-500 dark:text-sky-400'
                                                                        : 'text-slate-500 before:hidden before:bg-slate-300 hover:text-slate-600 hover:before:block dark:text-slate-400 dark:before:bg-slate-700 dark:hover:text-slate-300'
                                                                )}
                                                            >
                                                                {link.title}
                                                            </Link>
                                                        )}
                                                    </li>
                                                </Fragment>
                                            )}
                                        </Fragment>
                                    )
                                })}
                            </ul>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
