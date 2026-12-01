import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ASM } from '@/lib/site'

const deliverables = ['Website design & development', 'Hosting & deployment', 'Technical support', 'Digital media partnership']

export function FeaturedProjectSection() {
  return (
    <section className="py-20 bg-brand-charcoal text-white" aria-labelledby="featured-project-heading">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              id="featured-project-heading"
              label="Featured Project"
              title="ASM Nigeria Conference 2026"
              subtitle="The maiden American Society for Microbiology Nigeria Conference, a four-day hybrid scientific meeting in Abuja. Healths.ng Media Limited served as Digital Media Partner."
              align="left"
              inverted
            />
            <ul className="mt-6 flex flex-wrap gap-2">
              {deliverables.map((d) => (
                <li key={d} className="text-xs font-semibold bg-white/10 border border-white/15 rounded-full px-3 py-1.5">
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/success-stories"
                className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-charcoal font-bold px-6 py-3 rounded-lg hover:bg-brand-gold-light transition-colors"
              >
                Read the case study <ArrowRight size={16} />
              </Link>
              <a
                href={ASM.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                Visit the live website <ExternalLink size={15} />
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-8">
            <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-3">What this shows</p>
            <p className="text-white/85 leading-relaxed">
              Conferences, associations and institutions need a reliable digital home for their
              programme, speakers, registration and announcements. This is the same discipline we
              bring to hospital, laboratory, researcher and organisation websites.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
