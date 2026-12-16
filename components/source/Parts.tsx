import Link from 'next/link'
import { MapPin, Star } from 'lucide-react'
import { Breadcrumbs, type Crumb } from '@/components/layout/Breadcrumbs'
import { Eyebrow, H1, LEAD, VerifiedBadge, Wrap } from '@/components/site/ui'
import { categoryLabel, checkLabel, MIN_REVIEWS_FOR_AVERAGE } from '@/lib/source/options'
import type { Review, Supplier } from '@/lib/source/data'
import { cn } from '@/lib/utils'

export function SourceHeader({ title, lead, crumbs, eyebrow = 'Healths.ng Source', children }: { title: string; lead: string; crumbs: Crumb[]; eyebrow?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-brand-teal-dark text-white">
      <Wrap className="flex flex-col items-start gap-4 py-8 md:py-14">
        <Breadcrumbs tone="dark" className="-ml-1" items={crumbs} />
        <Eyebrow className="text-brand-gold-light">{eyebrow}</Eyebrow>
        <h1 className={cn(H1, 'max-w-[820px] break-words')}>{title}</h1>
        <p className={cn(LEAD, 'max-w-[720px] text-white/90')}>{lead}</p>
        {children}
      </Wrap>
    </section>
  )
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} aria-hidden="true" className={n <= Math.round(value) ? 'fill-brand-gold text-brand-gold' : 'text-brand-field'} />
      ))}
    </span>
  )
}

export function RatingSummary({ reviews }: { reviews: Review[] }) {
  const count = reviews.length
  if (count === 0) return <span className="text-sm text-brand-slate">No buyer reviews yet</span>
  const noun = count === 1 ? 'buyer review' : 'buyer reviews'
  if (count < MIN_REVIEWS_FOR_AVERAGE) return <span className="text-sm text-brand-slate">{count} {noun}. Too few for an average.</span>
  const average = Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / count) * 10) / 10
  return (
    <span className="flex flex-wrap items-center gap-2 text-sm">
      <Stars value={average} /> <b>{average}</b> <span className="text-brand-slate">from {count} {noun}</span>
    </span>
  )
}

export function SupplierCard({ supplier: s }: { supplier: Supplier }) {
  return (
    <Link href={`/source/suppliers/${s.slug}`} className="flex min-w-0 flex-col gap-3 rounded-2xl border bg-white p-5 hover:border-brand-teal active:bg-brand-teal-50">
      {(s.sponsored || s.founding) && (
        <span className="flex flex-wrap gap-2">
          {s.sponsored && <span className="rounded-full bg-brand-warm-gray px-3 py-1 text-xs font-bold">Sponsored</span>}
          {s.founding && <span className="rounded-full bg-[#fde6b3] px-3 py-1 text-xs font-bold">Founding supplier</span>}
        </span>
      )}
      <b className="break-words font-display text-xl leading-tight">{s.name}</b>
      {s.places.length > 0 && <span className="flex items-center gap-1.5 text-sm text-brand-slate"><MapPin size={15} className="shrink-0" aria-hidden="true" />{s.places.join(', ')}</span>}
      {s.summary && <span className="line-clamp-3 break-words text-[15px] leading-normal text-brand-slate">{s.summary}</span>}
      <span className="text-[13px] font-bold text-brand-teal">{s.categories.map(categoryLabel).join(' · ')}</span>
      {s.checks.length > 0 ? (
        <VerifiedBadge className="rounded-xl text-xs">Checked: {[...new Set(s.checks.map((c) => checkLabel(c.what).toLowerCase()))].join(', ')}</VerifiedBadge>
      ) : (
        <span className="text-xs font-bold text-brand-slate">Listed. Nothing checked yet.</span>
      )}
      <span className="mt-auto"><RatingSummary reviews={s.reviews} /></span>
    </Link>
  )
}
