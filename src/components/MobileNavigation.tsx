'use client'

import { Suspense, useCallback, useEffect, useState } from 'react'
import { useAddress } from '@/app/providers'
import { WarmLink as Link } from '@/components/WarmLink'
import { useSearchParams } from 'next/navigation'
import { Dialog } from '@headlessui/react'

import { getLocaleMessages, resolveLocaleFromPathname, withLocale } from '@/lib/site-locale'
import { links } from '@/lib/links'
import { Logo } from '@/components/Logo'
import { Navigation } from '@/components/Navigation'

function MenuIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      {...props}
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      {...props}
    >
      <path d="M5 5l14 14M19 5l-14 14" />
    </svg>
  )
}

function CloseOnNavigation({ close }: { close: () => void }) {
  let pathname = useAddress()
  let searchParams = useSearchParams()

  useEffect(() => {
    close()
  }, [pathname, searchParams, close])

  return null
}

export function MobileNavigation({ siteLinks }: { siteLinks: Array<{ title: string; href: string }> }) {
  let [isOpen, setIsOpen] = useState(false)
  let pathname = useAddress()
  let { locale } = resolveLocaleFromPathname(pathname)
  let messages = getLocaleMessages(locale)
  let close = useCallback(() => setIsOpen(false), [setIsOpen])

  function onLinkClick(event: React.MouseEvent<HTMLAnchorElement>) {
    let link = event.currentTarget
    if (
      link.pathname + link.search + link.hash ===
      window.location.pathname + window.location.search + window.location.hash
    ) {
      close()
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="-m-2 p-2"
        aria-label={messages.openNavigationLabel}
      >
        <MenuIcon className="h-6 w-6 stroke-slate-500" />
      </button>
      <Suspense fallback={null}>
        <CloseOnNavigation close={close} />
      </Suspense>
      <Dialog
        open={isOpen}
        onClose={() => close()}
        className="fixed inset-0 z-50 flex items-start overflow-y-auto bg-slate-900/50 pr-10 backdrop-blur lg:hidden"
        aria-label={messages.openNavigationLabel}
      >
        <Dialog.Panel className="min-h-full w-full max-w-xs bg-white px-4 pb-12 pt-5 dark:bg-slate-900 sm:px-6">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => close()}
              aria-label={messages.closeNavigationLabel}
              className="-m-2 p-2"
            >
              <CloseIcon className="h-6 w-6 stroke-slate-500" />
            </button>
            <Link href={withLocale('/', locale)} className="ml-6" aria-label={`iSPA Element, ${messages.homeAriaLabel}`}>
              <Logo />
            </Link>
          </div>
          <ul role="list" className="mt-6 border-b border-slate-200 px-1 pb-4 dark:border-slate-700">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onLinkClick}
                  className="block py-1.5 font-display text-lg text-slate-900 dark:text-white"
                >
                  {link.title}
                </Link>
              </li>
            ))}
            <li>
              <a href={links.repository} className="block py-1.5 font-display text-lg text-slate-900 dark:text-white">
                GitHub
              </a>
            </li>
          </ul>
          <Navigation className="mt-5 px-1" onLinkClick={onLinkClick} />
        </Dialog.Panel>
      </Dialog>
    </>
  )
}
