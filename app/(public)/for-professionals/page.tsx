import type { Metadata } from 'next'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { spotlightSteps } from '@/components/art/steps-data'
import Link from 'next/link'
import { BadgeCheck, GraduationCap, PenLine, Star } from 'lucide-react'
import { SpotlightPortrait } from '@/components/site/SpotlightPortrait'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, ACTION, VerifiedBadge, Wrap } from '@/components/site/ui'
import { getSiteSettings, getSpotlights } from '@/lib/content/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'For Health Professionals',
  description: 'Doctors, nurses, pharmacists, lab scientists and researchers: apply to be featured, or learn how to present your work online.',
  path: '/for-professionals',
})

export const revalidate = 3600

const ways = [
  { icon: Star, title: 'Get a Spotlight', body: 'A profile on Healths.ng about you and your specialty, with your registration checked. We share it with our readers and in our newsletter.', href: '/get-featured?interest=spotlight', action: 'Apply for a Spotlight' },
  { icon: GraduationCap, title: 'Take a course', body: 'Courses on LinkedIn, research profiles and healthcare marketing, taught by people who do this work.', href: '/training', action: 'See the courses' },
  { icon: PenLine, title: 'Write for us', body: 'Write an article or review one. Your name and credentials appear on it.', href: '/get-featured?interest=contributor', action: 'Become a contributor' },
]

const SECTION = 'flex flex-col gap-8 py-9 md:py-[88px]'

export default function ForProfessionalsPage() {
  const spotlight = getSpotlights()[0]
  const { spotlightPolicy } = getSiteSettings()

  return (
    <>
      <section className="bg-gradient-to-br from-brand-teal-dark to-brand-charcoal text-white">
        <Wrap className={'grid items-center gap-4 lg:gap-10 py-8 md:py-[88px] lg:grid-cols-2 lg:gap-14'}>
          <div className="flex max-w-[760px] flex-col gap-5">
            <Eyebrow className="text-brand-gold">For licensed health professionals</Eyebrow>
            <h1 className={H1}>Make your work easier to find</h1>
            <p className={cn(LEAD, 'text-white/90')}>
              Doctors, nurses, pharmacists, lab scientists and researchers: apply to be featured, or learn how to present your work online.
            </p>
            <div className="cta-row">
              <ButtonLink href="/get-featured" variant="gold">Apply to be featured</ButtonLink>
              <ButtonLink href="/spotlights" variant="outlineWhite">See Spotlights</ButtonLink>
            </div>
          </div>
          {spotlight ? (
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
          ) : (
            <Scene person="doctor" icons={[Star, BadgeCheck]} says="I want people to find my work." className="order-first max-w-[220px] sm:max-w-[320px] lg:order-none" />
          )}
        </Wrap>
      </section>

      <section aria-labelledby="ways-heading">
        <Wrap className={SECTION}>
          <h2 id="ways-heading" className={H2}>Three ways to take part</h2>
          <div className="reveal-group grid gap-6 md:grid-cols-3">
            {ways.map(({ icon: Icon, title, body, href, action }) => (
              <div key={title} className="flex flex-col gap-3 rounded-2xl border p-7">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-teal-50">
                  <Icon size={22} className="text-brand-teal" aria-hidden="true" />
                </span>
                <h3 className="text-[22px] font-bold">{title}</h3>
                <p className="leading-relaxed text-brand-slate">{body}</p>
                <Link href={href} className={cn(ACTION, 'mt-auto')}>{action}</Link>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-off-white" aria-labelledby="how-heading">
        <Wrap className={SECTION}>
          <h2 id="how-heading" className={H2}>How a Spotlight works</h2>
          <Steps steps={spotlightSteps} />
          {spotlightPolicy && <p className="rounded-xl border bg-white p-5 text-[15px] leading-relaxed text-brand-slate">{spotlightPolicy}</p>}
        </Wrap>
      </section>

      <CtaBand title="Would you like us to feature your work?">
        <ButtonLink href="/get-featured" variant="gold">Apply to be featured</ButtonLink>
      </CtaBand>
    </>
  )
}
