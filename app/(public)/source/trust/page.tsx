import type { Metadata } from 'next'
import { SourceHeader } from '@/components/source/Parts'
import { H2, TEXT_LINK } from '@/components/site/ui'
import { CHECKS, MIN_REVIEWS_FOR_AVERAGE } from '@/lib/source/options'
import { SITE } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'How Source checks suppliers',
  description: 'What Healths.ng Source checks, what it does not guarantee, how reviews work, the rules and how we earn.',
  path: '/source/trust',
})

const section = 'flex scroll-mt-24 flex-col gap-3 leading-relaxed'
const bullets = 'flex list-disc flex-col gap-1.5 pl-5'

export default function TrustPage() {
  return (
    <>
      <SourceHeader title="Trust, rules and money" lead="Plain answers about what you can rely on and what you cannot." crumbs={[{ label: 'Source', href: '/source' }, { label: 'Trust' }]} />
      <div className="mx-auto flex max-w-[760px] flex-col gap-10 px-4 py-10 md:py-14">
        <section className={section}>
          <h2 className={H2}>What we may check</h2>
          <ul className={bullets}>{CHECKS.map((c) => <li key={c.value}>{c.label}</li>)}</ul>
          <p>Not every supplier has every check. Each profile lists only the checks actually done, with the date.</p>
        </section>
        <section className={section}>
          <h2 className={H2}>What we do not guarantee</h2>
          <p>A check is not a guarantee of price, stock, quality, delivery or repair. Before paying, confirm the details in writing, ask for a proper invoice and verify permits for regulated goods. Healths.ng does not hold your money.</p>
        </section>
        <section className={section}>
          <h2 className={H2}>Reviews and ratings</h2>
          <ul className={bullets}>
            <li>Only buyers we invite after a request can review.</li>
            <li>We check a review against the request before publishing. We do not hold back a review just because it is low.</li>
            <li>An average appears only after {MIN_REVIEWS_FOR_AVERAGE} reviews.</li>
            <li>A supplier may reply to or dispute a review by writing to us.</li>
          </ul>
        </section>
        <section id="rules" className={section}>
          <h2 className={H2}>The rules</h2>
          <ul className={bullets}>
            <li>No requests or offers involving microbes, strains, cultures of organisms or clinical samples.</li>
            <li>No controlled chemicals, precursors, narcotics, radioactive or explosive materials.</li>
            <li>No medicines for patients.</li>
            <li>Suppliers of regulated goods must hold the permits the law requires.</li>
            <li>No patient information in any form.</li>
          </ul>
        </section>
        <section className={section}>
          <h2 className={H2}>How we earn</h2>
          <p>Asking for help is free. Healths.ng also sells websites, visibility and training, which suppliers may buy. We may later charge for larger sourcing jobs, supplier profiles, sponsorship, or a fee from a supplier on a completed order. If a fee applies to your request, we tell you before you go ahead. Sponsored listings are labelled, and paying never buys a check, a rating or a higher place in the list.</p>
        </section>
        <section className={section}>
          <h2 className={H2}>Report a problem</h2>
          <p>Email <a href={`mailto:${SITE.email}?subject=Source%20problem`} className={TEXT_LINK}>{SITE.email}</a> with your reference. If you suspect fraud or a fake regulated product, also tell the police or the relevant regulator.</p>
        </section>
      </div>
    </>
  )
}
