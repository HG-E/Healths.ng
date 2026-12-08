import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { ArticleCta } from '@/components/articles/ArticleCta'
import { CopyLink } from '@/components/articles/CopyLink'
import { NewsletterForm } from '@/components/site/NewsletterForm'
import { Eyebrow, TEXT_LINK, VerifiedBadge, Wrap, initials } from '@/components/site/ui'
import { mdxComponents } from '@/components/mdx'
import {
  getArticleBySlug,
  getAllSlugs,
  getRelatedArticles,
  CATEGORY_LABELS,
} from '@/lib/content/articles'
import { getReviewer } from '@/lib/content/site'
import { formatDate } from '@/lib/utils/formatDate'
import { cn } from '@/lib/utils'
import { buildMetadata } from '@/lib/utils/seo'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return {}
  return buildMetadata({
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt ?? article.title,
    path: `/articles/${slug}`,
    ogImage: article.coverImage,
    article: { publishedTime: article.publishedAt, authors: article.author ? [article.author] : undefined },
  })
}

export const revalidate = 60

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const related = await getRelatedArticles(slug, article.category, 3)
  const reviewer = getReviewer(article.reviewer)
  const author = article.author ?? 'Healths.ng'
  const categoryLabel = article.category ? CATEGORY_LABELS[article.category] : undefined
  const url = `https://healths.ng/articles/${slug}`
  const aboutHealth = article.category === 'health-tips' || article.category === 'community-health'

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt ?? '',
    image: article.coverImage ? `https://healths.ng${article.coverImage}` : 'https://healths.ng/og/default-og.jpg',
    datePublished: article.publishedAt ?? '',
    author: article.author
      ? { '@type': 'Person', name: article.author, jobTitle: article.authorRole }
      : { '@type': 'Organization', name: 'Healths.ng' },
    ...(reviewer && { editor: { '@type': 'Person', name: reviewer.name, jobTitle: reviewer.credential } }),
    publisher: { '@type': 'Organization', name: 'Healths.ng Media Limited', url: 'https://healths.ng' },
    keywords: article.tags?.join(', '),
  }

  const shareLinks = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${article.title} ${url}`)}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />

      <Wrap className="flex flex-col gap-8 pb-20 pt-8 md:pb-24 md:pt-10">
        <Breadcrumbs
          className="-mb-3"
          items={[
            { label: 'Articles', href: '/articles' },
            ...(categoryLabel ? [{ label: categoryLabel, href: `/articles?category=${article.category}` }] : []),
            { label: article.title },
          ]}
        />

        <header className="flex max-w-[820px] flex-col gap-5">
          <Eyebrow>{categoryLabel ? `${categoryLabel} · ` : ''}{article.readingTimeMinutes} min read</Eyebrow>
          <h1 className="font-display text-[32px] font-extrabold leading-[1.12] md:text-[46px]">{article.title}</h1>
          {article.excerpt && <p className="font-serif text-xl leading-normal text-brand-slate md:text-[22px]">{article.excerpt}</p>}
          <div className="flex flex-wrap items-center gap-5 pt-2 text-[15px] text-brand-slate">
            <span className="flex items-center gap-2.5">
              <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-teal-50 font-bold text-brand-teal-dark">
                {article.authorAvatar ? <Image src={article.authorAvatar} alt="" fill className="object-cover" sizes="44px" /> : initials(author)}
              </span>
              <span>
                <b className="text-brand-charcoal">{author}</b>
                {article.authorRole && <><br />{article.authorRole}</>}
              </span>
            </span>
            {article.publishedAt && <span>Published {formatDate(article.publishedAt)}</span>}
            {reviewer && (
              <VerifiedBadge className="self-center">
                Reviewed by {reviewer.name}{reviewer.credential && `, ${reviewer.credential}`}
                {article.reviewedAt && ` · ${formatDate(article.reviewedAt)}`}
              </VerifiedBadge>
            )}
          </div>
        </header>

        {article.coverImage && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-brand-teal-50 md:aspect-[16/7]">
            <Image src={article.coverImage} alt={article.title} fill loading="eager" fetchPriority="high" className="object-cover" sizes="(max-width: 1200px) 100vw, 1136px" />
          </div>
        )}

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <article className="flex min-w-0 max-w-[680px] flex-col gap-6">
            {article.keyTakeaways.length > 0 && (
              <div className="rounded-xl bg-brand-teal-50 p-6">
                <h2 className="mb-2.5 text-[15px] font-bold tracking-wide text-brand-teal-dark">KEY TAKEAWAYS</h2>
                <ul className="flex flex-col gap-2.5 text-[17px] leading-normal">
                  {article.keyTakeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            )}

            <div className="prose article-body">
              <MDXRemote source={article.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
            </div>

            {aboutHealth && (
              <p className="rounded-xl border border-red-300 bg-red-50 p-5 leading-normal">
                <b>In an emergency,</b> do not wait or rely on an article. Call <a href="tel:112" className="font-bold underline">112</a> or go to the nearest hospital.
              </p>
            )}

            {article.warningSigns && (
              <p className="rounded-xl border border-brand-gold bg-[#fff7e6] p-5 leading-normal">
                <b>When to see a professional.</b> {article.warningSigns}
              </p>
            )}

            <div className="flex flex-col gap-2 border-t pt-6 text-[15px] leading-relaxed text-brand-slate">
              {article.sources.length > 0 && (
                <>
                  <b className="text-brand-charcoal">Sources</b>
                  <ol className="list-decimal pl-5">
                    {article.sources.map((s) => <li key={s} className="break-words">{s}</li>)}
                  </ol>
                </>
              )}
              <p className="text-sm">
                This article is for information and does not replace advice from a licensed professional.
                {aboutHealth && !reviewer && ' It has not yet been through named professional review.'}
              </p>
            </div>

            <ArticleCta category={article.category} />

            {article.authorBio && (
              <div className="rounded-xl border p-5">
                <b>About {author}</b>
                <p className="mt-1.5 text-[15px] leading-relaxed text-brand-slate">{article.authorBio}</p>
              </div>
            )}
          </article>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
            {reviewer && (
              <div className="flex flex-col gap-2.5 rounded-xl bg-brand-teal-50 p-5">
                <b className="text-xs tracking-[0.1em] text-brand-teal-dark">PROFESSIONALLY REVIEWED</b>
                <div className="flex items-center gap-3">
                  <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-brand-teal font-bold text-white">{initials(reviewer.name)}</span>
                  <span className="text-[15px] leading-snug">
                    <b>{reviewer.name}</b>
                    <br />
                    {[reviewer.credential, reviewer.registration].filter(Boolean).join(' · ')}
                  </span>
                </div>
                {(article.reviewedAt || article.nextReviewAt) && (
                  <p className="text-sm text-brand-slate">
                    {article.reviewedAt && `Reviewed ${formatDate(article.reviewedAt)}. `}
                    {article.nextReviewAt && `Next review due ${formatDate(article.nextReviewAt)}.`}
                  </p>
                )}
                <Link href="/about#editorial-policy" className={cn(TEXT_LINK, 'text-sm')}>How we review</Link>
              </div>
            )}
            <div className="flex flex-col gap-2.5 rounded-xl border p-5">
              <b>Get a health article by email each week</b>
              <NewsletterForm stacked source="article" />
            </div>
            <div className="flex flex-col items-start gap-1 rounded-xl border p-5 text-[15px]">
              <b>Share</b>
              {shareLinks.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="py-1.5 text-brand-teal underline underline-offset-2">{label}</a>
              ))}
              <CopyLink url={url} />
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="flex flex-col gap-5 border-t pt-6" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-display text-[28px] font-extrabold">Keep reading</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/articles/${r.slug}`} className="flex flex-col gap-2 rounded-xl border p-5 hover:border-brand-teal">
                  {r.category && <Eyebrow>{CATEGORY_LABELS[r.category]}</Eyebrow>}
                  <span className="font-display text-[19px] font-bold leading-snug">{r.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Wrap>
    </>
  )
}
