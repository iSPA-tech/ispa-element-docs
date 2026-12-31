import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { defaultSiteLocale, isSiteLocale, withLocale } from '@/lib/site-locale'

const publicFileRegex = /\.[^/]+$/

/** The start of an application that is built for `/showcase/<app>/`. The router of React draws nothing without the final slash. */
const applicationStart = /^\/showcase\/(library|projects)$/

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    const withoutSlash = pathname.replace(/\/+$/, '')
    const address = applicationStart.test(withoutSlash) ? `${withoutSlash}/` : withoutSlash || '/'
    if (address !== pathname) {
        // Set as a path: `//example.com/`, read as an address, would lead to another host.
        const url = new URL(request.url)
        url.pathname = address
        return NextResponse.redirect(url, 308)
    }

    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/images') ||
        // The showcase applications have no language in their address (next.config.mjs).
        pathname.startsWith('/showcase/') ||
        publicFileRegex.test(pathname)
    ) {
        return NextResponse.next()
    }

    const firstSegment = pathname.split('/').filter(Boolean)[0]

    if (isSiteLocale(firstSegment)) {
        return NextResponse.next()
    }

    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = withLocale(pathname, defaultSiteLocale)

    return NextResponse.redirect(redirectUrl)
}

export const config = {
    matcher: '/:path*',
}
