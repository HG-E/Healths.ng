import type { Metadata } from 'next'
import { Mic, Star } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { spotlightSteps } from '@/components/art/steps-data'
import Link from 'next/link'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { SpotlightPortrait } from '@/components/site/SpotlightPortrait'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, VerifiedBadge, Wrap } from '@/components/site/ui'
import { getSpotlights } from '@/lib/content/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Spotlights',
  description: 'The Nigerian health professionals worth knowing: real stories, in their own words.',
  path: '/spotlights',
})

export const revalidate = 60

export default function SpotlightsPage() {
  const [latest, ...more] = getSpotlights()

  return (
    <>
      <section className="bg-brand-teal-dark text-white">
        <Wrap className="grid items-center gap-8 py-12 md:py-[72px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex flex-col items-start gap-5">
          <Eyebrow className="text-brand-gold">Spotlights</Eyebrow>
          <h1 className={cn(H1, 'max-w-[820px]')}>The Nigerian health professionals worth knowing.</h1>
          <p className={cn(LEAD, 'max-w-[720px] text-white/90')}>Real stories, in their own words, from licensed professionals across the country.</p>
          <ButtonLink href="/get-featured?interest=spotlight" variant="gold">Apply to be featured</ButtonLink>
          </div>
          <Scene person="scientist" icons={[Mic, Star]} says="Here is my story." />
        </Wrap>
      </section>

      {latest ? (
        <section aria-label="Latest Spotlight">
          <Wrap className="grid items-center gap-8 py-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 md:py-[72px]">
            <SpotlightPortrait spotlight={latest} className="h-[320px] rounded-[20px] md:h-[420px]" sizes="(max-width: 768px) 100vw, 500px" />
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Latest Spotlight{latest.sponsored && ' · Sponsored'}</Eyebrow>
              {latest.quote && <blockquote className="font-display text-2xl font-bold leading-snug md:text-[30px]">“{latest.quote}”</blockquote>}
              <p className="text-[17px]"><b>{latest.name}</b>{[latest.specialty, latest.city].filter(Boolean).length > 0 && ` · ${[latest.specialty, latest.city].filter(Boolean).join(', ')}`}</p>
              {latest.summary && <p className="text-[17px] leading-relaxed text-brand-slate">{latest.summary}</p>}
              <ButtonLink href={`/spotlights/${latest.slug}`} variant="outline">Read the full story</ButtonLink>
            </div>
          </Wrap>
        </section>
      ) : (
        <section aria-labelledby="first-heading">
          <div className="mx-auto flex max-w-[760px] flex-col items-center gap-4 px-5 py-16 text-center md:py-24">
            <h2 id="first-heading" className={H2}>Applications are open for our first Spotlights.</h2>
            <p className="leading-relaxed text-brand-slate">
              We check each professional&apos;s registration, interview them, and publish only what they approve.
            </p>
            <ButtonLink href="/for-professionals">See how a Spotlight works</ButtonLink>
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="bg-brand-off-white" aria-labelledby="more-heading">
          <Wrap className="flex flex-col gap-7 py-14 md:py-[72px]">
            <h2 id="more-heading" className={H2}>More Spotlights</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((s) => (
                <Link key={s.slug} href={`/spotlights/${s.slug}`} className="flex flex-col overflow-hidden rounded-2xl border bg-white hover:border-brand-teal">
                  <SpotlightPortrait spotlight={s} className="h-[200px]" sizes="(max-width: 640px) 100vw, 380px" />
                  <span className="flex flex-col gap-2 p-5">
                    <b className="font-display text-xl">{s.name}</b>
                    <span className="text-[15px] text-brand-slate">{[s.specialty, s.city].filter(Boolean).join(' · ')}</span>
                    {s.sponsored && <span className="self-start rounded-full bg-brand-warm-gray px-3 py-1 text-xs font-bold">Sponsored</span>}
                    {s.registrationVerified && <VerifiedBadge className="text-xs">Registration verified</VerifiedBadge>}
                    {s.oneLine && <span className="text-[15px] leading-normal text-brand-slate">{s.oneLine}</span>}
                  </span>
                </Link>
              ))}
            </div>
            <p className="text-sm text-brand-slate">Only professionals whose registration we have checked carry the verified badge. Any paid feature is labelled Sponsored.</p>
          </Wrap>
        </section>
      )}

      <section aria-labelledby="how-heading">
        <Wrap className="flex flex-col gap-7 py-14 md:py-[72px]">
          <h2 id="how-heading" className={H2}>How a Spotlight works</h2>
          <Steps steps={spotlightSteps} />
        </Wrap>
      </section>

      <CtaBand title="Your work deserves to be seen. Tell us your story.">
        <ButtonLink href="/get-featured?interest=spotlight" variant="gold">Apply to be featured</ButtonLink>
      </CtaBand>

      <NewsletterSection />
    </>
  )
}
