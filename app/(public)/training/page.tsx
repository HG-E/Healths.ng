import type { Metadata } from 'next'
import { CalendarCheck, GraduationCap, Lightbulb, Repeat, UserRound } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import Image from 'next/image'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, ACTION, Wrap } from '@/components/site/ui'
import { getSiteSettings } from '@/lib/content/site'
import { whatsappLink } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Training courses',
  description: 'Practical courses for Nigerian health professionals and teams: LinkedIn branding, research visibility, digital literacy and healthcare marketing.',
  path: '/training',
})

export const revalidate = 3600

const cohorts = [
  { audience: 'FOR DOCTORS, NURSES, PHARMACISTS', title: 'LinkedIn branding for health professionals', body: 'Build a profile that patients, employers and partners trust. Photo, headline, story and a posting habit you can keep.', detail: 'cohortLinkedIn' },
  { audience: 'FOR RESEARCHERS AND ACADEMICS', title: 'Research visibility', body: 'Set up ORCID, Google Scholar and a research profile so other people can find and cite your work.', detail: 'cohortResearch' },
  { audience: 'FOR CLINICS AND LABS', title: 'Digital literacy for health teams', body: 'Everyday tools, safe data habits and clear online communication for your staff.', detail: 'cohortLiteracy' },
  { audience: 'FOR PRACTICE OWNERS', title: 'Healthcare marketing basics', body: 'Get found on Google and Maps, write for patients, and measure what brings enquiries.', detail: 'cohortMarketing' },
] as const

const formats = [
  { name: 'Individual place', body: 'Join a course on a set date.' },
  { name: 'Group course', body: 'A team of 5 to 15 learns together, with a resource pack.' },
  { name: 'In-house day', body: 'A full day at your facility, built around your team.', highlight: true },
]

const SECTION = 'flex flex-col gap-7 py-9 md:py-[72px]'

export default function TrainingPage() {
  const settings = getSiteSettings()

  return (
    <>
      <section className="bg-brand-charcoal text-white">
        <Wrap className="grid items-center gap-8 py-8 md:py-[72px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex flex-col items-start gap-5">
          <Eyebrow className="text-brand-gold">Training</Eyebrow>
          <h1 className={cn(H1, 'max-w-[820px]')}>Training to help people find your work</h1>
          <p className={cn(LEAD, 'max-w-[720px] text-[#d4d4e0]')}>
            Practical courses for health professionals and teams, taught by people who do this work. You finish with a better profile and a plan you can keep up.
          </p>
          <ButtonLink href={whatsappLink('Hello Healths.ng, when are your next training courses?')} variant="gold">Ask about upcoming dates</ButtonLink>
          </div>
          <Scene person="doctor" icons={[GraduationCap, Lightbulb]} says="I can do this." />
        </Wrap>
      </section>

      <section aria-labelledby="leave-heading">
        <Wrap className="flex flex-col gap-7 pt-14 md:pt-[72px]">
          <h2 id="leave-heading" className={H2}>What you leave with</h2>
          <Steps
            steps={[
              { icon: UserRound, title: 'A profile', body: 'One that shows who you are and what you do.' },
              { icon: CalendarCheck, title: 'A plan', body: 'Clear next actions for your role and goal.' },
              { icon: Repeat, title: 'A habit', body: 'A routine you can keep after the course ends.' },
            ]}
          />
        </Wrap>
      </section>

      <section aria-labelledby="cohorts-heading">
        <Wrap className={SECTION}>
          <h2 id="cohorts-heading" className={H2}>Courses for individuals</h2>
          <div className="reveal-group grid gap-6 md:grid-cols-2">
            {cohorts.map(({ audience, title, body, detail }) => (
              <div key={title} className="flex flex-col items-start gap-3 rounded-2xl border p-7">
                <span className="text-xs font-bold tracking-[0.1em] text-brand-teal">{audience}</span>
                <h3 className="text-[22px] font-extrabold">{title}</h3>
                <p className="leading-relaxed text-brand-slate">{body}</p>
                {settings[detail] && <p className="text-sm text-brand-slate">{settings[detail]}</p>}
                <a href={whatsappLink(`Hello Healths.ng, I would like to reserve a place on "${title}". Please share dates and pricing.`)} target="_blank" rel="noopener noreferrer" className={cn(ACTION, 'mt-auto')}>
                  Reserve a place
                </a>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-off-white" aria-labelledby="teams-heading">
        <Wrap className={SECTION}>
          <h2 id="teams-heading" className={H2}>Training for your team</h2>
          <div className="reveal-group grid gap-6 md:grid-cols-3">
            {formats.map(({ name, body, highlight }) => (
              <div key={name} className={cn('flex flex-col gap-3 rounded-2xl border bg-white p-7', highlight && 'border-2 border-brand-teal')}>
                <h3 className="text-xl font-extrabold">{name}</h3>
                <p className="leading-relaxed text-brand-slate">{body}</p>
                <ButtonLink href={whatsappLink(`Hello Healths.ng, I would like pricing for training: ${name}.`)} variant={highlight ? 'primary' : 'outline'} className="mt-auto">
                  Get pricing
                </ButtonLink>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section aria-label="Your facilitator">
        <Wrap className="py-9 md:py-[72px]">
          <div className="grid max-w-[900px] items-center gap-10 sm:grid-cols-[200px_1fr]">
            <div className="relative flex h-60 w-[200px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-teal to-brand-green font-display text-5xl font-extrabold text-white">
              {settings.facilitatorPhoto ? <Image src={settings.facilitatorPhoto} alt="Ekene Hillary" fill className="object-cover" sizes="200px" /> : 'EH'}
            </div>
            <div className="flex flex-col gap-2.5">
              <Eyebrow>Your facilitator</Eyebrow>
              <h2 className="text-[26px] font-extrabold">Ekene Hillary</h2>
              <p className="text-[17px] leading-relaxed text-brand-slate">
                Founder of Healths.ng. Runs digital visibility clinics for academic and professional institutions, with over ten years in digital health.
              </p>
            </div>
          </div>
        </Wrap>
      </section>

      <CtaBand title="Not sure which course suits you? Tell us your job and what you want to achieve.">
        <ButtonLink href="/get-featured?interest=training" variant="gold">Talk to us</ButtonLink>
      </CtaBand>
    </>
  )
}
