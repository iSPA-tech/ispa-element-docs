import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { defaultSiteLocale, isSiteLocale, withLocale } from '@/lib/site-locale'
import { tidyPath } from '@/lib/slashes.mjs'

const publicFileRegex = /\.[^/]+$/

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    const path = tidyPath(pathname)
    if (path !== pathname) {
        const url = new URL(request.url)
        url.pathname = path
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
