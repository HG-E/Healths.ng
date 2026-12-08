import type { Metadata } from 'next'
import { Globe, GraduationCap, Landmark, MapPin, Megaphone, Newspaper, UserRound } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { workingSteps } from '@/components/art/steps-data'
import Link from 'next/link'
import { ButtonLink, CtaBand, ACTION, Eyebrow, H1, H2, LEAD, Wrap } from '@/components/site/ui'
import { whatsappLink } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Services and Pricing',
  description: 'Digital presence, content and training for hospitals, laboratories, researchers, associations and health-tech founders in Nigeria.',
  path: '/services',
})

const ask = (what: string) => whatsappLink(`Hello Healths.ng, I would like pricing for ${what}.`)

const lineIcons = [Globe, UserRound, Landmark, Newspaper, GraduationCap, Megaphone]

const lines = [
  { href: '/services/healthcare-digital-transformation', title: 'Healthcare digital presence', body: 'Websites, Google listings and social pages' },
  { href: '/services/professional-researcher-visibility', title: 'Professional and researcher visibility', body: 'LinkedIn, ORCID, research profiles' },
  { href: '/services/conference-institutional-platforms', title: 'Conference and institutional platforms', body: 'Event and association websites' },
  { href: '/services/health-media-content', title: 'Health media and content', body: 'Articles, campaigns and newsletters' },
  { href: '/services/training-capacity-building', title: 'Training and capacity building', body: 'Courses, public or for your staff' },
  { href: '/services/brand-media-consulting', title: 'Brand and media consulting', body: 'Positioning, campaigns and media relations' },
]

const plans = [
  {
    name: 'Starter',
    tagline: 'For a clinic or practice that needs the basics online.',
    features: ['Five-page website, built in month one', 'Google Business Profile management', 'Three social posts a week', 'Monthly analytics report', 'Email and WhatsApp support'],
  },
  {
    name: 'Growth',
    tagline: 'For organisations that want more enquiries from patients and partners.',
    features: ['Everything in Starter', 'Two SEO articles a month', 'Bi-monthly patient newsletter', 'Facebook and Google Ads management (ad budget billed separately)', 'Bi-weekly strategy calls', 'Quarterly competitor report'],
    highlight: true,
  },
  {
    name: 'Partner',
    tagline: 'For institutions that want us to run their whole online presence.',
    features: ['Everything in Growth', 'Dedicated senior account manager', 'PR and media placements', 'Multi-channel campaigns and brand strategy', 'Staff digital skills training'],
  },
]

const training = [
  { name: 'Individual enrolment', body: 'Courses on set dates: LinkedIn, digital skills, research profiles' },
  { name: 'Group course', body: 'Teams of 5 to 15, with a resource pack' },
  { name: 'In-house training', body: 'Full day at your facility, customised' },
]

const oneTime = ['Website design and development', 'Brand identity kit', 'Google Business Profile setup', 'Health content, per article', 'Social media audit and setup', 'Email newsletter template and setup']

const faqs = [
  { q: 'What is the contract?', a: "Month-to-month after a 3-month minimum. Cancel with 30 days' notice. Pause once a year with 14 days' notice." },
  { q: 'Are there setup fees?', a: 'No separate setup fee. Your five-page website or listing setup is built in month one and paid for within the 3-month minimum.' },
  { q: 'Is there an NGO or diaspora rate?', a: 'Registered NGOs get a discount with a CAC or NGO registration number. International and diaspora clients can ask for a quote in US dollars.' },
  { q: 'Do prices include VAT?', a: 'Fees are quoted in naira, with 7.5% VAT added.' },
  { q: 'How fast do you reply?', a: 'Within 24 business hours.' },
]

const SECTION = 'flex flex-col gap-8 py-9 md:py-20'

function QuoteRow({ name, body }: { name: string; body?: string }) {
  return (
    <a href={ask(name.toLowerCase())} target="_blank" rel="noopener noreferrer" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-5 hover:border-brand-teal">
      <span className="min-w-0 flex-1">
        <b>{name}</b>
        {body && <span className="block text-sm text-brand-slate">{body}</span>}
      </span>
      <span className="inline-flex min-h-10 items-center rounded-full bg-brand-teal-50 px-4 text-sm font-bold text-brand-teal-dark">Get pricing</span>
    </a>
  )
}

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-teal-dark to-brand-charcoal text-white">
        <Wrap className="grid items-center gap-8 py-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex flex-col items-start gap-5">
          <Eyebrow className="text-brand-gold">Healths.ng Services</Eyebrow>
          <h1 className={cn(H1, 'max-w-[820px]')}>Help for health organisations that want to be found online</h1>
          <p className={cn(LEAD, 'max-w-[680px] text-white/90')}>
            Digital presence, content and training for hospitals, laboratories, researchers, associations and health-tech founders, from the team behind Healths.ng.
          </p>
          <div className="cta-row">
            <ButtonLink href="/free-review" variant="gold">Get my free Digital Presence Review</ButtonLink>
            <ButtonLink href={whatsappLink('Hello Healths.ng, I would like to talk about your services.')} variant="outlineWhite">Chat on WhatsApp</ButtonLink>
          </div>
          </div>
          <Scene person="scientist" icons={[Globe, MapPin]} says="Can patients find us?" />
        </Wrap>
      </section>

      <section aria-labelledby="lines-heading">
        <Wrap className={SECTION}>
          <h2 id="lines-heading" className={H2}>What we do</h2>
          <div className="reveal-group grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lines.map(({ href, title, body }, i) => {
              const Icon = lineIcons[i]
              return (
              <Link key={href} href={href} className="flex items-start gap-4 rounded-xl border p-5 transition-[translate,border-color] duration-200 hover:border-brand-teal motion-safe:hover:-translate-y-1">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal-50">
                  <Icon size={22} className="text-brand-teal" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1.5">
                  <b>{title}</b>
                  <span className="text-sm text-brand-slate">{body}</span>
                </span>
              </Link>
              )
            })}
          </div>
        </Wrap>
      </section>

      <section id="plans" className="scroll-mt-4 bg-brand-off-white" aria-labelledby="plans-heading">
        <Wrap className={SECTION}>
          <div className="flex flex-col gap-2">
            <h2 id="plans-heading" className={H2}>Monthly plans</h2>
            <p className="text-[17px] leading-relaxed text-brand-slate">Month-to-month after a 3-month minimum. Cancel with 30 days&apos; notice.</p>
          </div>
          <div className="reveal-group grid gap-6 lg:grid-cols-3">
            {plans.map(({ name, tagline, features, highlight }) => (
              <div key={name} className={cn('flex flex-col gap-4 rounded-2xl border bg-white p-8', highlight && 'border-[3px] border-brand-teal bg-brand-teal-50')}>
                <h3 className="text-2xl font-bold">{name}</h3>
                <p className="text-[15px] text-brand-slate">{tagline}</p>
                <ul className="flex flex-col gap-2.5 text-[15px] leading-normal">
                  {features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <ButtonLink href={ask(`the ${name} monthly plan`)} variant={highlight ? 'primary' : 'outline'} className="mt-auto">
                  Ask about {name}
                </ButtonLink>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-teal-50" aria-labelledby="process-heading">
        <Wrap className={SECTION}>
          <div className="flex flex-col gap-2">
            <h2 id="process-heading" className={H2}>What working with us looks like</h2>
            <p className="max-w-[720px] text-[17px] leading-relaxed text-brand-slate">We tell you what we are doing, what it costs and what has changed.</p>
          </div>
          <Steps steps={workingSteps} />
        </Wrap>
      </section>

      <section className="bg-brand-off-white">
        <Wrap className="grid gap-8 py-9 md:py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className={H2}>Training</h2>
            {training.map((t) => <QuoteRow key={t.name} {...t} />)}
            <Link href="/training" className={ACTION}>See the courses →</Link>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className={H2}>One-time services</h2>
            {oneTime.map((name) => <QuoteRow key={name} name={name} />)}
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="faq-heading">
        <div className="mx-auto flex max-w-[880px] flex-col gap-5 px-5 py-14 md:px-8 md:py-20">
          <h2 id="faq-heading" className={H2}>Common questions</h2>
          {faqs.map(({ q, a }) => (
            <div key={q} className="border-t pt-4">
              <h3 className="font-body font-bold">{q}</h3>
              <p className="mt-1.5 leading-relaxed text-brand-slate">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Not sure which plan fits? Tell us what you need.">
        <ButtonLink href="/contact#booking" variant="gold">Book a free discovery call</ButtonLink>
        <ButtonLink href={whatsappLink('Hello Healths.ng, I am not sure which plan fits. Here is what I need:')} variant="outlineWhite">Chat on WhatsApp</ButtonLink>
      </CtaBand>
    </>
  )
}
