import type { Metadata } from 'next'
import Link from 'next/link'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { CTASection } from '@/components/sections/CTASection'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Our Team',
  description: 'Meet the dedicated team behind Healths.ng Media Limited — health professionals, digital experts, and media specialists.',
  path: '/team',
})

export const revalidate = 3600

export default function TeamPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-brand-teal to-brand-green text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-white/60 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Our Team</li>
            </ol>
          </nav>
          <SectionHeading label="Our Team" title="The People Behind Healths.ng" subtitle="A passionate team of health communicators, digital strategists, and media professionals dedicated to transforming African healthcare." inverted />
        </div>
      </section>

      <section className="py-20 bg-white" aria-labelledby="team-grid-heading">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <h2 id="team-grid-heading" className="sr-only">Team Members</h2>
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Team profiles coming soon.</p>
            <p className="text-gray-400 text-sm mt-2">We&apos;re a growing team — profiles will be published here shortly.</p>
          </div>
        </div>
      </section>

      <CTASection title="Interested in Joining Our Team?" subtitle="We're always looking for passionate health communicators, digital strategists, and creatives. Reach out to us." primaryCTA={{ label: 'Get in Touch', href: '/contact' }} />
    </>
  )
}
