import type { MetadataRoute } from 'next'
import { getAllArticles } from '@/lib/content/articles'
import { getSpotlights } from '@/lib/content/site'
import { getSuppliers } from '@/lib/source/data'

const BASE = 'https://healths.ng'
const now = new Date()

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()

  const articleUrls: MetadataRoute.Sitemap = articles.map(({ slug, publishedAt }) => ({
    url: `${BASE}/articles/${slug}`,
    lastModified: publishedAt ? new Date(publishedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    { url: BASE, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    ...['/source', '/source/request', '/source/survey', '/source/suppliers', '/source/list-your-business', '/source/trust'].map((p) => ({ url: `${BASE}${p}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...getSuppliers().map(({ slug }) => ({ url: `${BASE}/source/suppliers/${slug}`, lastModified: now })),
    { url: `${BASE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/services/healthcare-digital-transformation`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/services/professional-researcher-visibility`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/services/conference-institutional-platforms`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/services/health-media-content`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/services/training-capacity-building`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/services/brand-media-consulting`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/free-review`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/for-professionals`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/spotlights`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/get-featured`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ...getSpotlights().map(({ slug }) => ({ url: `${BASE}/spotlights/${slug}`, lastModified: now })),
    { url: `${BASE}/articles`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/training`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/success-stories`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    ...articleUrls,
  ]
}
