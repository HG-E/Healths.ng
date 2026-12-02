import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/keystatic', '/source/team', '/source/review'] },
    ],
    sitemap: 'https://healths.ng/sitemap.xml',
    host: 'https://healths.ng',
  }
}
