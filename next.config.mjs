import withSearch from './src/markdoc/search.mjs'

const showcase = '/showcase/library'

/** @type {import("next").NextConfig} */
const nextConfig = {
    // Pin the tracing root to this project: a stray lockfile in a parent folder would otherwise be picked up.
    outputFileTracingRoot: process.cwd(),
    async rewrites() {
        return {
            // The showcase is a single page application in `public/showcase/library` (scripts/sync-showcase.mjs). Its files are served as
            // they are; every other address under it is a screen, which index.html draws.
            afterFiles: [showcase, `${showcase}/:path((?!assets/).*)`].map((source) => ({ source, destination: `${showcase}/index.html` })),
        }
    },
    async headers() {
        return [
            {
                source: `${showcase}/:path*`,
                headers: [
                    // A preview: the owner decides when search engines may list it.
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'no-referrer' },
                    // `connect-src 'none'`: the showcase has no backend, and nothing a person types may leave the browser.
                    {
                        key: 'Content-Security-Policy',
                        value: "default-src 'self'; connect-src 'none'; form-action 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'self'",
                    },
                ],
            },
            { source: `${showcase}/assets/:path*`, headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
        ]
    },
}

export default withSearch(nextConfig)
