import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { CTASection } from '@/components/sections/CTASection'
import { whatsappLink } from '@/lib/site'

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
  featuresTitle,
  features,
  audienceTitle,
  audience,
  proof,
  closingTitle,
  closingSubtitle,
}: ServicePageProps) {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-brand-teal to-brand-teal-dark text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-white/60 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">{title}</li>
            </ol>
          </nav>
          <div className="max-w-2xl">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <HeroIcon size={28} />
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-4">{title}</h1>
            <p className="text-white/85 text-xl leading-relaxed mb-8">{intro}</p>
            <a href={whatsappLink(primaryCta.whatsappMessage)} target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-brand-teal hover:bg-brand-teal-50 font-bold px-8">
                {primaryCta.label}
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" aria-labelledby="features-heading">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <SectionHeading id="features-heading" label="What's Included" title={featuresTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {features.map(({ icon: Icon, title: t, description }) => (
              <div key={t} className="p-6 rounded-2xl bg-brand-warm-gray border border-gray-100 hover:border-brand-teal/30 transition-colors">
                <div className="w-10 h-10 bg-brand-teal-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={20} className="text-brand-teal" />
                </div>
                <h3 className="font-display font-bold text-brand-charcoal mb-2">{t}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-warm-gray" aria-labelledby="audience-heading">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading id="audience-heading" label="Who This Is For" title={audienceTitle} align="left" />
              <ul className="mt-8 space-y-3">
                {audience.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle size={18} className="text-brand-teal shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-brand-teal/20">
              {proof ? (
                <>
                  <p className="text-brand-teal font-semibold text-sm uppercase tracking-widest mb-2">Our work</p>
                  <h3 className="font-display font-bold text-2xl text-brand-charcoal mb-4">{proof.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{proof.body}</p>
                  <Link href={proof.href}>
                    <Button variant="outline" className="w-full font-bold">{proof.linkLabel}</Button>
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-brand-teal font-semibold text-sm uppercase tracking-widest mb-2">Pricing</p>
                  <h3 className="font-display font-bold text-2xl text-brand-charcoal mb-4">Scoped to your project</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Every project is different. Tell us what you need and we will send a clear proposal.
                  </p>
                </>
              )}
              <a href={whatsappLink(primaryCta.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="block mt-4">
                <Button className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-bold">
                  Get Pricing on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection title={closingTitle} subtitle={closingSubtitle} />
    </>
  )
}
