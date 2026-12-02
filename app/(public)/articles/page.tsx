import type { Metadata } from 'next'
import { BookOpen, Search } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import Link from 'next/link'
import Image from 'next/image'
import { SearchForm } from '@/components/site/SearchForm'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, VerifiedBadge, Wrap } from '@/components/site/ui'
import { CATEGORY_LABELS, getActiveCategories, getAllArticles } from '@/lib/content/articles'
import { getReviewer } from '@/lib/content/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Health Articles',
  description: 'Plain-language health articles for Nigerians: health tips, community health, research, digital skills and professional growth.',
  path: '/articles',
})

export const revalidate = 60

const PAGE_SIZE = 9

interface ArticlesPageProps {
  searchParams: Promise<{ category?: string | string[]; page?: string; q?: string | string[] }>
}

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v)

function pageHref(page: number, category?: string, q?: string) {
  const query = new URLSearchParams()
  if (q) query.set('q', q)
  if (category) query.set('category', category)
  if (page > 1) query.set('page', String(page))
  const search = query.toString()
  return search ? `/articles?${search}` : '/articles'
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const params = await searchParams
  const { page } = params
  const category = first(params.category)
  const q = first(params.q)?.trim().slice(0, 80) ?? ''
  const [all, categories] = await Promise.all([getAllArticles(), getActiveCategories()])
  // Every word must appear somewhere in the title, summary, tags or topic.
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const filtered = all.filter((a) => {
    if (category && a.category !== category) return false
    const text = [a.title, a.excerpt, a.tags?.join(' '), a.category?.replace(/-/g, ' ')].join(' ').toLowerCase()
    return words.every((w) => text.includes(w))
  })
  const heading = q
    ? `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'} for “${q}”`
    : category
      ? Object.hasOwn(CATEGORY_LABELS, category) ? CATEGORY_LABELS[category] : 'Articles'
      : 'Latest'

  const featured = category || q ? undefined : (all.find((a) => a.featured) ?? all[0])
  const rest = featured ? filtered.filter((a) => a.slug !== featured.slug) : filtered
  const totalPages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE))
  const current = Math.min(totalPages, Math.max(1, parseInt(page ?? '1', 10) || 1))
  const shown = rest.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const featuredReviewer = getReviewer(featured?.reviewer)

  return (
    <>
      <section className="bg-brand-teal-50">
        <Wrap className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 py-12 md:py-[72px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex min-w-0 flex-col items-start gap-5">
          <Eyebrow>Health articles</Eyebrow>
          <h1 className={cn(H1, 'max-w-[820px]')}>Health answers you can trust, in plain language.</h1>
          <p className={cn(LEAD, 'max-w-[720px] text-brand-slate')}>
            Each article names its author. Where a professional has reviewed it, their name appears too.
          </p>
          <SearchForm key={q} defaultValue={q} />
          <nav aria-label="Article categories" className="no-scrollbar -mx-5 flex max-w-[calc(100%+2.5rem)] gap-2.5 overflow-x-auto whitespace-nowrap px-5 py-1 md:mx-0 md:max-w-full md:flex-wrap md:px-0">
            {[{ value: '', label: 'All' }, ...categories].map(({ value, label }) => {
              const active = !q && (category ?? '') === value
              return (
                <Link
                  key={value}
                  href={pageHref(1, value)}
                  aria-current={active ? 'page' : undefined}
                  className={cn('rounded-full px-4 py-2.5 text-sm font-bold', active ? 'bg-brand-teal text-white' : 'bg-white hover:bg-brand-warm-gray')}
                >
                  {label}
                </Link>
              )
            })}
          </nav>
          </div>
          <Scene person="nurse" icons={[BookOpen, Search]} says="What is on your mind?" className="hidden lg:block" />
        </Wrap>
      </section>

      {featured && current === 1 && (
        <section aria-label="Featured article">
          <Wrap className="pt-12 md:pt-16">
            <Link href={`/articles/${featured.slug}`} className="group grid items-center gap-8 md:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-teal-dark via-brand-teal to-brand-green">
                {featured.coverImage && (
                  <Image src={featured.coverImage} alt="" fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 580px" />
                )}
              </div>
              <div className="flex flex-col gap-3.5">
                <Eyebrow>
                  Featured{featured.category && ` · ${CATEGORY_LABELS[featured.category]}`} · {featured.readingTimeMinutes} min
                </Eyebrow>
                <h2 className={cn(H2, 'group-hover:text-brand-teal')}>{featured.title}</h2>
                {featured.excerpt && <p className="text-[17px] leading-relaxed text-brand-slate">{featured.excerpt}</p>}
                {featuredReviewer ? (
                  <VerifiedBadge>Reviewed by {featuredReviewer.name}{featuredReviewer.credential && `, ${featuredReviewer.credential}`}</VerifiedBadge>
                ) : (
                  featured.author && <span className="text-[15px] text-brand-slate">By {featured.author}</span>
                )}
              </div>
            </Link>
          </Wrap>
        </section>
      )}

      <section aria-labelledby="latest-heading">
        <Wrap className="flex flex-col gap-7 pb-16 pt-12">
          <h2 id="latest-heading" className={H2}>{heading}</h2>
          {shown.length > 0 ? (
            <div className="reveal-group grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
            </div>
          ) : (
            <p className="text-brand-slate">
              {q ? 'No article matches that yet. Try a shorter word, or ' : 'Nothing here yet. '}
              <Link href="/articles" className="font-bold text-brand-teal underline">see all articles</Link>.
            </p>
          )}
          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={pageHref(n, category, q)}
                  aria-current={n === current ? 'page' : undefined}
                  className={cn('flex size-11 items-center justify-center rounded-lg text-sm font-bold', n === current ? 'bg-brand-teal text-white' : 'border hover:border-brand-teal')}
                >
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </Wrap>
      </section>

      <CtaBand title="Have something to teach? Write or review for Healths.ng.">
        <ButtonLink href="/get-featured?interest=contributor" variant="gold">Become a contributor</ButtonLink>
      </CtaBand>

      <NewsletterSection />
    </>
  )
}
