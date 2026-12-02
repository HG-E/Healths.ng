import type { Metadata } from 'next'

interface SeoConfig {
  title: string
  description: string
  path?: string
  ogImage?: string
  noIndex?: boolean
  /** Set for articles, so shares carry the date and author. */
  article?: { publishedTime?: string; authors?: string[] }
}

// Search results cut titles near 60 characters and descriptions near 160.
function clip(text: string, max: number) {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,;:.]$/, '')}…`
}

export function buildMetadata({
  title,
  description,
  path = '',
  ogImage = '/og/default-og.jpg',
  noIndex = false,
  article,
}: SeoConfig): Metadata {
  const url = `https://healths.ng${path}`

  const summary = clip(description, 160)

  return {
    // Long titles drop the "| Healths.ng" suffix rather than lose their own words.
    title: title.length > 48 ? { absolute: title } : title,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      ...(article ? { type: 'article' as const, ...article } : { type: 'website' as const }),
      siteName: 'Healths.ng',
      locale: 'en_NG',
      title,
      description: summary,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description: summary, images: [ogImage] },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}
