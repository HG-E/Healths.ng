import { ButtonLink } from '@/components/site/ui'

// The next step offered after an article, matched to who reads that category.
const BY_CATEGORY: Record<string, { title: string; body: string; href: string; action: string }> = {
  'digital-skills': {
    title: 'Is your organisation easy to find online?',
    body: 'Get a free one-page review of how patients and partners see you, and what to fix first.',
    href: '/free-review',
    action: 'Get my free review',
  },
  research: {
    title: 'Is your work easy to find?',
    body: 'We help researchers and academics connect ORCID, Google Scholar and professional profiles.',
    href: '/services/professional-researcher-visibility',
    action: 'See researcher visibility',
  },
  'professional-growth': {
    title: 'Let people know about your work',
    body: 'Apply for a Spotlight, write for us, or join one of our courses.',
    href: '/for-professionals',
    action: 'For health professionals',
  },
}

const FALLBACK = {
  title: 'Do you run a clinic, pharmacy or laboratory?',
  body: 'Get a free one-page review of how people find you online.',
  href: '/free-review',
  action: 'Get my free review',
}

export function ArticleCta({ category }: { category?: string }) {
  const { title, body, href, action } = (category && BY_CATEGORY[category]) || FALLBACK
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl bg-brand-teal p-6 text-white">
      <p className="font-display text-xl font-bold">{title}</p>
      <p className="leading-relaxed text-white/90">{body}</p>
      <ButtonLink href={href} variant="gold">{action}</ButtonLink>
    </div>
  )
}
