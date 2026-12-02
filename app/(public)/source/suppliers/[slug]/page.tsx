import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Check as CheckIcon } from 'lucide-react'
import { RatingSummary, SourceHeader, Stars } from '@/components/source/Parts'
import { ButtonLink, CARD, TEXT_LINK } from '@/components/site/ui'
import { categoryLabel, checkLabel } from '@/lib/source/options'
import { getSupplier, getSuppliers } from '@/lib/source/data'
import { SITE } from '@/lib/site'
import { formatDate } from '@/lib/utils/formatDate'
import { buildMetadata } from '@/lib/utils/seo'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 60

export const generateStaticParams = () => getSuppliers().map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSupplier((await params).slug)
  if (!s) return {}
  return buildMetadata({ title: s.name, description: s.summary ?? `${s.name} on Healths.ng Source.`, path: `/source/suppliers/${s.slug}` })
}

export default async function SupplierPage({ params }: Props) {
  const s = getSupplier((await params).slug)
  if (!s) notFound()
  const report = `mailto:${SITE.email}?subject=${encodeURIComponent(`Problem with a Source listing: ${s.name}`)}`

  return (
    <>
      <SourceHeader title={s.name} lead={[s.categories.map(categoryLabel).join(' · '), s.places.join(', ')].filter(Boolean).join(' | ')} crumbs={[{ label: 'Source', href: '/source' }, { label: 'Suppliers', href: '/source/suppliers' }, { label: s.name }]}>
        <ButtonLink href={`/source/request?supplier=${s.slug}`} variant="gold">Ask about this supplier</ButtonLink>
      </SourceHeader>

      <div className="mx-auto flex max-w-[760px] flex-col gap-5 px-4 py-8 md:py-12">
        {(s.sponsored || s.founding) && (
          <p className="text-sm font-bold">{[s.sponsored && 'Sponsored: this supplier pays for placement or promotion.', s.founding && 'Founding supplier.'].filter(Boolean).join(' ')}</p>
        )}
        {s.summary && <p className="whitespace-pre-line break-words text-[17px] leading-relaxed">{s.summary}</p>}
        {s.website && <a href={s.website} target="_blank" rel="noopener noreferrer nofollow" className={`${TEXT_LINK} self-start break-all py-1`}>Visit website</a>}

        <section className={`${CARD} flex flex-col gap-4`} aria-labelledby="checks-heading">
          <h2 id="checks-heading" className="text-xl font-extrabold">What we checked</h2>
          {s.checks.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {s.checks.map((c, i) => (
                <li key={i} className="flex gap-3">
                  <CheckIcon size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span><b>{checkLabel(c.what)}</b><span className="block text-sm text-brand-slate">{[c.how, `checked ${formatDate(c.date)}`].filter(Boolean).join(', ')}</span></span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-brand-slate">Nothing has been checked yet.</p>
          )}
          <p className="text-sm leading-relaxed text-brand-slate">Anything not listed here has not been checked. A check is not a guarantee of any product or job.</p>
        </section>

        <section className={`${CARD} flex flex-col gap-4`} aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="text-xl font-extrabold">Buyer reviews</h2>
          <RatingSummary reviews={s.reviews} />
          {s.reviews.map((r) => (
            <article key={r.slug} className="flex flex-col gap-1.5 border-t pt-4">
              <Stars value={r.rating} />
              {r.comment && <p className="whitespace-pre-line break-words leading-relaxed">{r.comment}</p>}
              <p className="text-sm text-brand-slate">
                {[r.reviewer ?? 'Buyer', r.date && formatDate(r.date), r.onTime ? 'On time' : 'Late', r.asDescribed ? 'As described' : 'Not as described'].filter(Boolean).join(' · ')}
              </p>
            </article>
          ))}
          <p className="text-sm text-brand-slate">Reviews come from buyers we invited after a request.</p>
        </section>

        <a href={report} className={`${TEXT_LINK} self-start py-2 text-sm`}>Report a problem with this listing</a>
      </div>
    </>
  )
}
