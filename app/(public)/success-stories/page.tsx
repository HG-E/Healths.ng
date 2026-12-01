import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { CTASection } from '@/components/sections/CTASection'
import { buildMetadata } from '@/lib/utils/seo'
import { ASM, whatsappLink } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: 'Our Work: ASM Nigeria Conference 2026',
  description:
    'Case study: Healths.ng Media Limited as Digital Media Partner for the maiden ASM Nigeria Conference in Abuja, delivering the conference website, hosting, deployment and technical support.',
  path: '/success-stories',
})

const platformFeatures = [
  'Conference overview, themes and "why attend" information',
  'Programme, schedule and speaker pages',
  'Abstract submission and registration information, with key deadlines',
  'Accommodation, venue and FAQ pages',
  'Planning committee, partners and contact pages',
  'Hybrid format messaging: in person in Abuja or online',
]

const deliverables = [
  'Website design and development',
  'Hosting and deployment',
  'Ongoing technical support',
  'Digital media partnership and online amplification',
]

export default function OurWorkPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-brand-teal to-brand-green text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-white/60 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Our Work</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <SectionHeading
              label="Case Study"
              title="ASM Nigeria Conference 2026"
              subtitle="The digital platform for the maiden American Society for Microbiology Nigeria Conference, a four-day hybrid scientific meeting in Abuja."
              inverted
              align="left"
            />
            <a
              href={ASM.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-white text-brand-teal font-bold px-6 py-3 rounded-lg hover:bg-brand-teal-50 transition-colors"
            >
              Visit the live website <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" aria-labelledby="case-heading">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <h2 id="case-heading" className="sr-only">Case study details</h2>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {[
              { k: 'Client', v: 'ASM Nigeria Conference' },
              { k: 'Dates', v: ASM.dates },
              { k: 'Location', v: 'Abuja, Nigeria' },
              { k: 'Format', v: 'Hybrid: in person and online' },
            ].map(({ k, v }) => (
              <div key={k} className="bg-brand-warm-gray rounded-xl p-5 border border-gray-100">
                <dt className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-1">{k}</dt>
                <dd className="text-sm font-semibold text-brand-charcoal">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-3">The challenge</p>
              <p className="text-gray-700 leading-relaxed">
                A first-of-its-kind national scientific conference needed a single, reliable
                digital home where researchers, clinicians, students and partners could find the
                programme, speakers, deadlines, registration and venue information, whether they
                planned to attend in Abuja or join online.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-green mb-3">Our role</p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Healths.ng Media Limited served as the conference&apos;s Digital Media Partner,
                amplifying its technology and digital reach online and delivering the platform
                itself.
              </p>
              <ul className="space-y-2">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={14} className="text-brand-teal shrink-0" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-100 bg-brand-warm-gray p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-4">What the platform includes</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {platformFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle size={14} className="text-brand-green shrink-0 mt-0.5" /> {f}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-10 text-gray-600 leading-relaxed">
            The conference lists Healths.ng Media Limited as its Digital Media Partner on its{' '}
            <a href={ASM.partnerPage} target="_blank" rel="noopener noreferrer" className="text-brand-teal font-semibold underline">
              partners page
            </a>
            . ASM Nigeria Conference name, brand and materials belong to their respective owners.
          </p>

          <div className="mt-12 p-8 rounded-2xl bg-brand-charcoal text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl mb-1">Planning a conference or institutional website?</h3>
              <p className="text-white/70 text-sm">Tell us about your event or organisation.</p>
            </div>
            <a
              href={whatsappLink('Hello Healths.ng, I saw the ASM Nigeria Conference project and would like to discuss a similar platform.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-brand-gold text-brand-charcoal font-bold px-6 py-3 rounded-lg hover:bg-brand-gold-light transition-colors shrink-0"
            >
              Discuss Your Project
            </a>
          </div>

          <p className="mt-10 text-sm text-gray-500">
            More case studies will be published here as projects are completed and clients give
            permission.
          </p>
        </div>
      </section>

      <CTASection
        title="Start a Project with Healths.ng"
        subtitle="Request a digital presence review or discuss your website, visibility or training needs."
        primaryCTA={{ label: 'Book a Discovery Call', href: '/contact#booking' }}
        secondaryCTA={{ label: 'Explore Our Services', href: '/services' }}
      />
    </>
  )
}
