import type { Metadata } from 'next'
import Link from 'next/link'
import { GraduationCap, PenLine, Star } from 'lucide-react'
import { SpotlightPortrait } from '@/components/site/SpotlightPortrait'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, TEXT_LINK, VerifiedBadge, Wrap } from '@/components/site/ui'
import { getSiteSettings, getSpotlights } from '@/lib/content/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'For Health Professionals',
  description: 'Doctors, nurses, pharmacists, lab scientists and researchers: get featured, build a credible online presence, and be found.',
  path: '/for-professionals',
})

export const revalidate = 3600

const ways = [
  { icon: Star, title: 'Get a Spotlight', body: 'A published profile on Healths.ng with your story, specialty and checked registration, shared to our readers and newsletter.', href: '/get-featured?interest=spotlight', action: 'Apply for a Spotlight' },
  { icon: GraduationCap, title: 'Learn visibility', body: 'Cohorts on LinkedIn branding, research visibility and healthcare marketing, taught by practitioners.', href: '/training', action: 'See the cohorts' },
  { icon: PenLine, title: 'Write for us', body: 'Contribute a bylined article or serve as a reviewer. Your credentials appear on every piece you touch.', href: '/get-featured?interest=contributor', action: 'Become a contributor' },
]

const steps = [
  { title: 'Apply', body: 'Short form with your registration details.' },
  { title: 'We verify', body: 'We check your licence with your professional body.' },
  { title: 'Interview', body: 'A 20-minute conversation, then you approve the draft.' },
  { title: 'Publish', body: 'Live on Healths.ng and in the newsletter.' },
]

const SECTION = 'flex flex-col gap-8 py-14 md:py-[88px]'

export default function ForProfessionalsPage() {
  const spotlight = getSpotlights()[0]
  const { spotlightPolicy } = getSiteSettings()

  return (
    <>
      <section className="bg-gradient-to-br from-brand-teal-dark to-brand-charcoal text-white">
        <Wrap className={cn('grid items-center gap-10 py-14 md:py-[88px]', spotlight && 'lg:grid-cols-2 lg:gap-14')}>
          <div className="flex max-w-[760px] flex-col gap-5">
            <Eyebrow className="text-brand-gold">For licensed health professionals</Eyebrow>
            <h1 className={H1}>Your expertise deserves to be found.</h1>
            <p className={cn(LEAD, 'text-white/90')}>
              Doctors, nurses, pharmacists, lab scientists and researchers: get featured, build a credible online presence, and be found by the patients and partners looking for you.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href="/get-featured" variant="gold">Apply to be featured</ButtonLink>
              <ButtonLink href="/spotlights" variant="outlineWhite">See Spotlights</ButtonLink>
            </div>
          </div>
          {spotlight && (
            <Link href={`/spotlights/${spotlight.slug}`} className="flex flex-col gap-3.5 rounded-2xl bg-white p-6 text-brand-charcoal">
              <Eyebrow>Latest Spotlight{spotlight.sponsored && ' · Sponsored'}</Eyebrow>
              <span className="flex items-center gap-4">
                <SpotlightPortrait spotlight={spotlight} className="size-[84px] shrink-0 rounded-full" sizes="84px" />
                <span>
                  <b className="font-display text-[22px]">{spotlight.name}</b>
                  <span className="block text-[15px] text-brand-slate">{[spotlight.specialty, spotlight.city].filter(Boolean).join(' · ')}</span>
                </span>
              </span>
              {spotlight.summary && <span className="leading-relaxed text-brand-slate">{spotlight.summary}</span>}
              {spotlight.registrationVerified && (
                <VerifiedBadge>Registration verified{spotlight.registration && `: ${spotlight.registration}`}</VerifiedBadge>
              )}
            </Link>
          )}
        </Wrap>
      </section>

      <section aria-labelledby="ways-heading">
        <Wrap className={SECTION}>
          <h2 id="ways-heading" className={H2}>Three ways in</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {ways.map(({ icon: Icon, title, body, href, action }) => (
              <div key={title} className="flex flex-col gap-3 rounded-2xl border p-7">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-teal-50">
                  <Icon size={22} className="text-brand-teal" aria-hidden="true" />
                </span>
                <h3 className="text-[22px] font-bold">{title}</h3>
                <p className="leading-relaxed text-brand-slate">{body}</p>
                <Link href={href} className={cn(TEXT_LINK, 'mt-auto')}>{action}</Link>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-off-white" aria-labelledby="how-heading">
        <Wrap className={SECTION}>
          <h2 id="how-heading" className={H2}>How a Spotlight works</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, body }, i) => (
              <li key={title} className="flex flex-col gap-2 rounded-xl border bg-white p-5">
                <b className="font-display text-[28px] text-brand-teal">{i + 1}</b>
                <b>{title}</b>
                <span className="text-[15px] leading-normal text-brand-slate">{body}</span>
              </li>
            ))}
          </ol>
          {spotlightPolicy && <p className="rounded-xl border bg-white p-5 text-[15px] leading-relaxed text-brand-slate">{spotlightPolicy}</p>}
        </Wrap>
      </section>

      <CtaBand title="Ready to be seen for the work you do?">
        <ButtonLink href="/get-featured" variant="gold">Apply to be featured</ButtonLink>
      </CtaBand>
    </>
  )
}
