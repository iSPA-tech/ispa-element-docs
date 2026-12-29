import { type MetadataRoute } from 'next'

import { siteUrl } from '@/lib/content/site.mjs'

export default function robots(): MetadataRoute.Robots {
    return { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` }
}
