import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import type { LucideIcon } from 'lucide-react'
import { Check, MessageCircle } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { enquirySteps } from '@/components/art/steps-data'
import { ButtonLink, CtaBand, Eyebrow, H1, H2, LEAD, Wrap, ACTION } from '@/components/site/ui'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

interface ServicePageProps {
  title: string
  heroIcon: LucideIcon
  intro: string
  primaryCta: { label: string; whatsappMessage: string }
  secondaryCta?: { label: string; href: string }
  featuresTitle: string
  features: Feature[]
  audienceTitle: string
  audience: string[]
  proof?: { title: string; body: string; href: string; linkLabel: string }
  closingTitle: string
  closingSubtitle: string
}

export function ServicePage({
  title,
  heroIcon: HeroIcon,
  intro,
  primaryCta,
  secondaryCta = { label: 'Get a free review', href: '/free-review' },
  featuresTitle,
  features,
  audienceTitle,
  audience,
  proof,
  closingTitle,
  closingSubtitle,
}: ServicePageProps) {
  const whatsapp = whatsappLink(primaryCta.whatsappMessage)

  return (
    <>
      <section className="bg-gradient-to-br from-brand-teal-dark to-brand-charcoal text-white">
        <Wrap className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 py-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="flex min-w-0 flex-col items-start gap-5">
          <Breadcrumbs tone="dark" className="-ml-1" items={[{ label: 'Services', href: '/services' }, { label: title }]} />
          <HeroIcon size={32} className="text-brand-gold" aria-hidden="true" />
          <h1 className={cn(H1, 'max-w-[820px]')}>{title}</h1>
          <p className={cn(LEAD, 'max-w-[680px] text-white/90')}>{intro}</p>
          <div className="cta-row">
            <ButtonLink href={whatsapp} variant="gold">{primaryCta.label}</ButtonLink>
            <ButtonLink href={secondaryCta.href} variant="outlineWhite">{secondaryCta.label}</ButtonLink>
          </div>
          </div>
          <Scene person="nurse" icons={[HeroIcon, MessageCircle]} says="How can we help?" />
        </Wrap>
      </section>

      <section aria-labelledby="features-heading">
        <Wrap className="flex flex-col gap-8 py-9 md:py-20">
          <h2 id="features-heading" className={H2}>{featuresTitle}</h2>
          <div className="reveal-group grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title: name, description }) => (
              <div key={name} className="flex flex-col gap-3 rounded-2xl border p-7">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-teal-50">
                  <Icon size={22} className="text-brand-teal" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="text-[15px] leading-relaxed text-brand-slate">{description}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-teal-50" aria-labelledby="start-heading">
        <Wrap className="flex flex-col gap-8 py-9 md:py-20">
          <h2 id="start-heading" className={H2}>How to get started</h2>
          <Steps steps={enquirySteps} />
        </Wrap>
      </section>

      <section className="bg-brand-off-white" aria-labelledby="audience-heading">
        <Wrap className="grid items-center gap-10 py-9 md:py-20 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-6">
            <h2 id="audience-heading" className={H2}>{audienceTitle}</h2>
            <ul className="flex flex-col gap-3">
              {audience.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-brand-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-2xl border bg-white p-8">
            <Eyebrow>{proof ? 'Our work' : 'Pricing'}</Eyebrow>
            <h3 className="text-2xl font-bold">{proof?.title ?? 'Priced for your project'}</h3>
            <p className="leading-relaxed text-brand-slate">
              {proof?.body ?? 'Every project is different. Tell us what you need and we will send a clear proposal.'}
            </p>
            {proof && <Link href={proof.href} className={ACTION}>{proof.linkLabel}</Link>}
            <ButtonLink href={whatsapp} className="w-full">Get pricing on WhatsApp</ButtonLink>
          </div>
        </Wrap>
      </section>

      <CtaBand title={closingTitle}>
        <p className="w-full max-w-sm text-white/90">{closingSubtitle}</p>
        <ButtonLink href="/contact#booking" variant="gold">Book a free discovery call</ButtonLink>
      </CtaBand>
    </>
  )
}
