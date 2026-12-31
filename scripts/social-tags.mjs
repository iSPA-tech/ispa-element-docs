// The tags that a chat reads for the preview of a link, for the applications under /showcase. Their title and
// description are already in the file; the picture is one of public/social (scripts/social-pictures.mjs).
import { readFileSync, writeFileSync } from 'node:fs'

const site = 'https://element.ispa.tech'

export function addSocialTags(file, app) {
    const html = readFileSync(file, 'utf8')
    if (html.includes('property="og:')) return
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
    if (!title || !description) throw new Error(`${file} has no title or no description`)
    const tags = [
        ['property', 'og:type', 'website'],
        ['property', 'og:site_name', 'iSPA Element'],
        ['property', 'og:title', title],
        ['property', 'og:description', description],
        ['property', 'og:url', `${site}/showcase/${app}/`],
        ['property', 'og:image', `${site}/social/${app}-en.jpg`],
        ['property', 'og:image:width', '1200'],
        ['property', 'og:image:height', '630'],
        ['name', 'twitter:card', 'summary_large_image'],
    ].map(([kind, name, content]) => `    <meta ${kind}="${name}" content="${content}" />\n`)
    writeFileSync(file, html.replace(/( *<link rel="icon")/, `${tags.join('')}$1`))
}
