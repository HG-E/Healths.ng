import Link from 'next/link'
import { ArrowRight, Building2, GraduationCap, Landmark, Newspaper, Stethoscope } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SITE, ASM, whatsappLink } from '@/lib/site'

const lanes = [
  { icon: Stethoscope, label: 'Healthcare websites & digital presence' },
  { icon: GraduationCap, label: 'Professional & researcher visibility' },
  { icon: Landmark, label: 'Conference & institutional platforms' },
  { icon: Newspaper, label: 'Health media & communication' },
  { icon: Building2, label: 'Training & digital capacity building' },
]

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-label="Hero">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-teal via-brand-teal/90 to-brand-green/80" />
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-brand-gold/10 blur-3xl" aria-hidden="true" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-7xl py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
              <span className="text-sm font-medium text-white/90">{SITE.tagline}</span>
            </div>

            <h1 className="font-display font-bold text-4xl md:text-5xl xl:text-6xl leading-tight mb-6">
              Your organisation does important work.{' '}
              <span className="text-brand-gold">Let&apos;s make it easier to discover.</span>
            </h1>

            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              We help healthcare organisations, professionals, researchers and institutions
              communicate better, build visibility and strengthen their digital presence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappLink('Hello Healths.ng, I would like to request a Digital Presence Review.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-white text-brand-teal hover:bg-brand-teal-50 font-bold px-8 w-full sm:w-auto">
                  Request a Digital Presence Review
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </a>
              <Link href="/success-stories">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/60 text-white hover:bg-white/10 font-semibold px-8 w-full sm:w-auto bg-transparent"
                >
                  See Our Recent Work
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-4 animate-slide-up">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-2">Recent project</p>
              <p className="font-display font-bold text-xl leading-snug">
                Digital Media Partner, {ASM.name}
              </p>
              <p className="text-white/75 text-sm mt-2">
                Conference website design, development, hosting and deployment for the maiden ASM
                Nigeria Conference in Abuja.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3">What we do</p>
              <ul className="space-y-2.5">
                {lanes.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 text-sm text-white/90">
                    <Icon size={16} className="text-brand-gold shrink-0" /> {label}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-white/60 text-xs px-1">
              {SITE.name} · CAC RC {SITE.cac}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
