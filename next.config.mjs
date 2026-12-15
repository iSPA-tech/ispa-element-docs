import withSearch from './src/markdoc/search.mjs'

/** @type {import("next").NextConfig} */
const nextConfig = {
    // Pin the tracing root to this project: a stray lockfile in a parent folder would otherwise be picked up.
    outputFileTracingRoot: process.cwd(),
}

export default withSearch(nextConfig)
