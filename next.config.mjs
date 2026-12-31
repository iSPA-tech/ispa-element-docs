import withSearch from './src/markdoc/search.mjs'

const showcase = '/showcase/library'
// Applications that run in the browser alone. The pages of this site frame them, and nobody else does.
const applications = [showcase, '/showcase/playground', '/showcase/patterns']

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
        return applications.flatMap((application) => [
            {
                source: `${application}/:path*`,
                headers: [
                    // A preview: the owner decides when search engines may list it.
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
