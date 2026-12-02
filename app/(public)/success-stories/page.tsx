import type { Metadata } from 'next'
import { Landmark, Monitor } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import Image from 'next/image'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { ButtonLink, Eyebrow, H1, H2, LEAD, TEXT_LINK, Wrap } from '@/components/site/ui'
import { getSiteSettings } from '@/lib/content/site'
import { ASM } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Our Work: ASM Nigeria Conference 2026',
  description: 'Case study: Healths.ng Media Limited as Digital Media Partner for the first ASM Nigeria Conference in Abuja, delivering the conference website, hosting and deployment.',
  path: '/success-stories',
})

export const revalidate = 3600

export default function OurWorkPage() {
  const { asmScreenshot, asmResult, asmQuote, asmQuoteBy } = getSiteSettings()

  const parts = [
    { title: 'The need', body: 'A first national scientific conference needed one reliable digital home for the programme, speakers, deadlines, registration and venue information, for people attending in Abuja or online.' },
    { title: 'What we did', body: 'Website design, development, hosting, deployment and technical support: themes, programme and speaker pages, abstract submission and registration information, venue, accommodation and FAQ pages.' },
    { title: 'The result', body: asmResult },
  ].filter((p) => p.body)

  return (
    <>
      <section className="bg-brand-teal-50">
        <Wrap className="grid items-center gap-8 py-12 md:py-[72px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex flex-col items-start gap-5">
          <Eyebrow>Our work</Eyebrow>
          <h1 className={cn(H1, 'max-w-[820px]')}>Work we are proud of, and the people it served.</h1>
          <p className={cn(LEAD, 'max-w-[720px] text-brand-slate')}>Real projects, described plainly. We only publish results we can show.</p>
          </div>
          <Scene person="doctor" icons={[Monitor, Landmark]} says="The programme is online!" />
        </Wrap>
      </section>

      <section aria-labelledby="case-heading">
        <Wrap className="flex flex-col gap-7 py-14 md:py-[72px]">
          {asmScreenshot && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] border md:aspect-[16/6]">
              <Image src={asmScreenshot} alt="The ASM Nigeria Conference website" fill className="object-cover object-top" sizes="(max-width: 1200px) 100vw, 1136px" />
            </div>
          )}
          <div className="flex max-w-[820px] flex-col gap-3">
            <Eyebrow>Case study · Conference platform</Eyebrow>
            <h2 id="case-heading" className="font-display text-[28px] font-extrabold leading-tight md:text-[38px]">First ASM Nigeria Conference, Abuja</h2>
            <p className="text-lg leading-relaxed text-brand-slate">
              Healths.ng was Digital Media Partner, and designed, built, hosted and launched the conference website for the meeting&apos;s first edition, held {ASM.dates} in a hybrid format.
            </p>
          </div>
          <div className="reveal-group grid gap-6 md:grid-flow-col md:auto-cols-fr">
            {parts.map(({ title, body }) => (
              <div key={title} className="flex flex-col gap-2 rounded-xl border p-6">
                <h3 className="text-lg font-extrabold">{title}</h3>
                <p className="leading-relaxed text-brand-slate">{body}</p>
              </div>
            ))}
          </div>
          {asmQuote && asmQuoteBy && (
            <figure className="flex max-w-[820px] flex-col gap-2.5 rounded-2xl bg-brand-teal-50 p-7">
              <blockquote className="font-display text-[22px] font-bold leading-snug">“{asmQuote}”</blockquote>
              <figcaption className="text-[15px] text-brand-slate">{asmQuoteBy}</figcaption>
            </figure>
          )}
          <div className="flex flex-col items-start gap-2">
            <a href={ASM.url} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>Visit the live conference site</a>
            <a href={ASM.partnerPage} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>See the conference partners page</a>
            <p className="pt-2 text-sm text-brand-slate">The ASM Nigeria Conference name, brand and materials belong to their respective owners.</p>
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-off-white" aria-labelledby="more-heading">
        <Wrap className="flex flex-col items-start gap-6 py-14 md:py-[72px]">
          <h2 id="more-heading" className={H2}>More case studies are on the way</h2>
          <p className="max-w-[720px] text-[17px] leading-relaxed text-brand-slate">We add each project once the client agrees and we have something real to show. Want yours to be next?</p>
          <ButtonLink href="/free-review">Get my free review</ButtonLink>
        </Wrap>
      </section>

      <NewsletterSection />
    </>
  )
}
