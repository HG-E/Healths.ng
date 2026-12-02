import type { Metadata } from 'next'
import { BookOpen, CalendarCheck, PenLine, ShieldCheck, UserRound } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import Link from 'next/link'
import Image from 'next/image'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, Wrap, initials } from '@/components/site/ui'
import { getAllArticles } from '@/lib/content/articles'
import { getReviewers, getSiteSettings } from '@/lib/content/site'
import { SITE } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'About, Reviewers and Editorial Policy',
  description: 'Healths.ng Media Limited publishes health information for Nigerians and gives the professionals behind it the visibility they have earned.',
  path: '/about',
})

export const revalidate = 3600

const SECTION = 'flex flex-col gap-7 py-14 md:py-20'

export default async function AboutPage() {
  const reviewers = getReviewers()
  const settings = getSiteSettings()
  const articles = await getAllArticles()

  const people = [
    {
      name: 'Ekene Hillary',
      role: 'Founder',
      bio: 'Over ten years in digital health. Built Uloogwu Health, which helped patients and health professionals connect faster during COVID-19. Runs digital visibility clinics for academic and professional institutions.',
      photo: settings.founderPhoto,
    },
    ...settings.team,
  ]

  const policies = [
    { title: 'Sources', body: settings.editorialSources },
    { title: 'Updates and corrections', body: settings.editorialCorrections ?? `To report an error, write to ${SITE.email}.` },
    { title: 'Independence', body: settings.editorialIndependence },
  ]

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo-full.png`,
    description: 'Health information, professional visibility and digital services for healthcare in Nigeria.',
    identifier: `CAC RC ${SITE.cac}`,
    address: { '@type': 'PostalAddress', addressCountry: 'NG' },
    contactPoint: { '@type': 'ContactPoint', email: SITE.email, telephone: `+${SITE.whatsappNumber}`, contactType: 'customer service' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      <section className="bg-brand-teal-50">
        <Wrap className="grid items-center gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex flex-col items-start gap-5">
          <Eyebrow className="text-brand-teal-dark">About Healths.ng</Eyebrow>
          <h1 className={cn(H1, 'max-w-[860px]')}>Reliable health knowledge, and the professionals behind it.</h1>
          <p className={cn(LEAD, 'max-w-[760px] text-brand-slate')}>
            Many Nigerians get health information from forwarded messages, and many qualified professionals are invisible online. Healths.ng exists to fix both: publish information people can trust, and give the professionals who write and review it the visibility they have earned.
          </p>
          </div>
          <Scene person="nurse" icons={[BookOpen, ShieldCheck]} says="Who wrote this?" />
        </Wrap>
      </section>

      <section>
        <Wrap className="reveal-group grid gap-6 py-14 md:grid-flow-col md:auto-cols-fr md:py-20">
          {[
            { title: 'Mission', body: 'Make health knowledge accessible and actionable for Nigerians, and equip professionals with the digital tools to be found.' },
            { title: 'Our story', body: settings.ourStory },
            { title: 'Registered in Nigeria', body: `${SITE.name} · CAC RC ${SITE.cac}.` },
          ]
            .filter((c) => c.body)
            .map(({ title, body }) => (
              <div key={title} className="flex flex-col gap-2.5 rounded-2xl border p-7">
                <h2 className="text-[22px] font-bold">{title}</h2>
                <p className="leading-relaxed text-brand-slate">{body}</p>
              </div>
            ))}
        </Wrap>
      </section>

      <section id="team" className="scroll-mt-4" aria-labelledby="team-heading">
        <Wrap className="flex flex-col gap-7 pb-14 md:pb-20">
          <h2 id="team-heading" className={H2}>The people behind Healths.ng</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {people.map(({ name, role, bio, photo }) => (
              <div key={name} className="grid items-center gap-6 rounded-2xl border p-7 sm:grid-cols-[140px_1fr]">
                <div className="relative flex h-[170px] w-[140px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-teal to-brand-green font-display text-3xl font-extrabold text-white">
                  {photo ? <Image src={photo} alt={name} fill className="object-cover" sizes="140px" /> : initials(name)}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[22px] font-bold">{name}</h3>
                  {role && <span className="text-sm font-bold text-brand-teal">{role}</span>}
                  {bio && <p className="text-[15px] leading-normal text-brand-slate">{bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="reviewers" className="scroll-mt-4 bg-brand-off-white" aria-labelledby="reviewers-heading">
        <Wrap className={SECTION}>
          <div className="flex flex-col gap-2">
            <h2 id="reviewers-heading" className={H2}>Our reviewers</h2>
            <p className="max-w-[720px] text-[17px] leading-relaxed text-brand-slate">
              {reviewers.length > 0
                ? 'Licensed professionals who check articles. Their name appears on each one they have reviewed.'
                : 'We are building our reviewer panel. Reviewers will be listed here by name, with their credentials.'}
            </p>
          </div>
          {reviewers.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviewers.map((r) => {
                const reviewed = articles.filter((a) => a.reviewer === r.slug)
                return (
                  <div key={r.slug} className="flex flex-col gap-3 rounded-2xl border bg-white p-6">
                    <div className="flex items-center gap-3.5">
                      <span className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-teal text-xl font-bold text-white">
                        {r.photo ? <Image src={r.photo} alt="" fill className="object-cover" sizes="64px" /> : initials(r.name)}
                      </span>
                      <span className="leading-snug">
                        <b className="text-lg">{r.name}</b>
                        <span className="block text-sm text-brand-slate">{r.credential}</span>
                      </span>
                    </div>
                    <p className="text-sm leading-normal text-brand-slate">{[r.details, r.registration].filter(Boolean).join(' · ')}</p>
                    {reviewed.length > 0 && (
                      <details className="text-sm">
                        <summary className="cursor-pointer font-bold text-brand-teal">Articles reviewed ({reviewed.length})</summary>
                        <ul className="mt-2 flex flex-col gap-1.5">
                          {reviewed.map((a) => <li key={a.slug}><Link href={`/articles/${a.slug}`} className="underline">{a.title}</Link></li>)}
                        </ul>
                      </details>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <ButtonLink href="/get-featured?interest=reviewer" className="self-start">Apply to review</ButtonLink>
          )}
        </Wrap>
      </section>

      <section id="editorial-policy" className="scroll-mt-4" aria-labelledby="policy-heading">
        <div className="mx-auto flex max-w-[880px] flex-col gap-5 px-5 py-14 md:px-8 md:py-20">
          <h2 id="policy-heading" className={H2}>Editorial policy</h2>
          <Steps
            stacked
            className="py-2"
            steps={[
              { icon: PenLine, title: 'A named author', body: 'Every article says who wrote it.' },
              { icon: UserRound, title: 'Named review', body: 'When a named professional has also reviewed it, their name appears.' },
              { icon: CalendarCheck, title: 'Look for the badge', body: 'It carries the review date. No badge means no named review.' },
            ]}
          />
          {policies.filter((p) => p.body).map(({ title, body }) => (
            <div key={title} className="border-t pt-4">
              <h3 className="font-body font-bold">{title}</h3>
              <p className="mt-1.5 leading-relaxed text-brand-slate">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand tone="charcoal" title="Are you a licensed professional? Join our reviewer panel.">
        <ButtonLink href="/get-featured?interest=reviewer" variant="gold">Become a reviewer</ButtonLink>
      </CtaBand>
    </>
  )
}
