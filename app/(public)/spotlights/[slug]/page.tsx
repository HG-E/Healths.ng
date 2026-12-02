import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { mdxComponents } from '@/components/mdx'
import { SpotlightPortrait } from '@/components/site/SpotlightPortrait'
import { ButtonLink, Eyebrow, H1, VerifiedBadge } from '@/components/site/ui'
import { getSpotlights } from '@/lib/content/site'
import { buildMetadata } from '@/lib/utils/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export function generateStaticParams() {
  return getSpotlights().map(({ slug }) => ({ slug }))
}

const find = (slug: string) => getSpotlights().find((s) => s.slug === slug)

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const spotlight = find((await params).slug)
  if (!spotlight) return {}
  return buildMetadata({
    title: `${spotlight.name}: Spotlight`,
    description: spotlight.oneLine ?? spotlight.summary ?? `A Healths.ng Spotlight on ${spotlight.name}.`,
    path: `/spotlights/${spotlight.slug}`,
    ogImage: spotlight.portrait,
  })
}

export default async function SpotlightPage({ params }: PageProps) {
  const spotlight = find((await params).slug)
  if (!spotlight) notFound()

  return (
    <article className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 py-10 md:py-16">
      <Breadcrumbs items={[{ label: 'Spotlights', href: '/spotlights' }, { label: spotlight.name }]} />
      <Eyebrow>Spotlight{spotlight.sponsored && ' · Sponsored'}</Eyebrow>
      <h1 className={H1}>{spotlight.name}</h1>
      <p className="text-brand-slate">{[spotlight.specialty, spotlight.city].filter(Boolean).join(' · ')}</p>
      {spotlight.registrationVerified && (
        <VerifiedBadge>Registration verified{spotlight.registration && `: ${spotlight.registration}`}</VerifiedBadge>
      )}
      <SpotlightPortrait spotlight={spotlight} className="h-[360px] rounded-2xl md:h-[460px]" sizes="(max-width: 760px) 100vw, 720px" />
      <div className="prose article-body">
        <MDXRemote source={spotlight.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>
      <ButtonLink href="/get-featured?interest=spotlight" variant="gold" className="self-start">Apply to be featured</ButtonLink>
    </article>
  )
}
