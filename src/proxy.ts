import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { defaultSiteLocale, isSiteLocale, withLocale } from '@/lib/site-locale'

const publicFileRegex = /\.[^/]+$/

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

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
