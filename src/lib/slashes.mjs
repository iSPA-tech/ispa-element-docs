/** The start of an application that is built for `/showcase/<app>/`. The router of React draws nothing without the final slash. */
const applicationStart = /^\/showcase\/(library|projects)$/

/** The path that an address should have: no final slash, except at the start of an application, and no empty parts. */
export function tidyPath(pathname) {
    // `//example.com/` would become a redirect to another host.
    const path = pathname.replace(/[/\\]{2,}/g, '/').replace(/\/$/, '')
    return applicationStart.test(path) ? `${path}/` : path || '/'
}
