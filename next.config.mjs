import withSearch from './src/markdoc/search.mjs'

// Single page applications with addresses of their own (scripts/sync-showcase.mjs).
const showcases = ['/showcase/library', '/showcase/projects']
// Applications that run in the browser alone. The pages of this site frame them, and nobody else does.
const applications = [...showcases, '/showcase/playground', '/showcase/patterns']

/** @type {import("next").NextConfig} */
const nextConfig = {
    // Pin the tracing root to this project: a stray lockfile in a parent folder would otherwise be picked up.
    outputFileTracingRoot: process.cwd(),
    // src/proxy.ts does this redirect: the start of an application keeps its final slash, every other address loses it.
    skipTrailingSlashRedirect: true,
    async rewrites() {
        return {
            // The files of a showcase are served as they are; every other address under it is a screen, which its index.html draws.
            afterFiles: showcases.flatMap((showcase) =>
                [showcase, `${showcase}/:path((?!assets/).*)`].map((source) => ({ source, destination: `${showcase}/index.html` }))
            ),
        }
    },
    async redirects() {
        // The Laravel application needs a server and is not online, so its address leads to the page about it.
        return [{ source: '/showcase/courses', destination: '/en/showcase/courses', permanent: false }]
    },
    async headers() {
        return applications.flatMap((application) => [
            {
                source: `${application}/:path*`,
                headers: [
                    // The pages about the applications are for search engines. The applications have an address for every search,
                    // filter and record, and none of those is worth a search result.
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'no-referrer' },
                    // `connect-src 'none'`: they have no backend, and nothing a person types may leave the browser. There is no
                    // `unsafe-eval`: the Blade examples of the playground bring their Alpine expressions as functions.
                    {
                        key: 'Content-Security-Policy',
                        value: "default-src 'self'; connect-src 'none'; form-action 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'self'",
                    },
                ],
            },
            { source: `${application}/assets/:path*`, headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
        ])
    },
}

export default withSearch(nextConfig)
