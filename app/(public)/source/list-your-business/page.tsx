import type { Metadata } from 'next'
import Link from 'next/link'
import { SourceForm } from '@/components/source/SourceForm'
import { SourceHeader } from '@/components/source/Parts'
import { TEXT_LINK } from '@/components/site/ui'
import { CATEGORIES, PLACES } from '@/lib/source/options'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'List your business on Source',
  description: 'Suppliers, repair engineers and laboratory service providers in Nigeria can apply to be listed.',
  path: '/source/list-your-business',
})

export default function ListPage() {
  return (
    <>
      <SourceHeader title="List your business" lead="For suppliers, repair and calibration engineers and laboratory service providers. A basic listing is free." crumbs={[{ label: 'Source', href: '/source' }, { label: 'List your business' }]} />
      <div className="mx-auto flex max-w-[680px] flex-col gap-5 px-4 py-8 md:py-12">
        <ul className="flex list-disc flex-col gap-1.5 rounded-2xl bg-brand-teal-50 py-5 pl-9 pr-5 text-[15px] leading-relaxed">
          <li>We show only what we have checked. Applying does not guarantee a listing.</li>
          <li>Payment never buys a check or a better rating.</li>
          <li>Full profiles, sourcing fees or sponsorship may become paid later. We tell you and agree terms before charging anything.</li>
          <li>Buyers may review you after a request. <Link href="/source/trust" className={TEXT_LINK}>Read how it works</Link>.</li>
        </ul>
        <SourceForm
          kind="supplier"
          title="Your application"
          submitLabel="Apply to be listed"
          successTitle="Application received."
          successMessage="We will contact you to check your details."
          privacyNote="We use these details to check and publish your listing. We do not publish personal phone numbers."
          fields={[
            { name: 'business', label: 'Business name', autoComplete: 'organization' },
            { name: 'registration', label: 'Business registration number', hint: 'For example your CAC number' },
            { name: 'address', label: 'Street address', autoComplete: 'street-address' },
            { name: 'place', label: 'State', type: 'select', options: PLACES },
            { name: 'categories', label: 'What do you offer?', type: 'checks', options: CATEGORIES },
            { name: 'offer', label: 'Describe your products or services', type: 'textarea' },
            { name: 'website', label: 'Website or social page', optional: true },
            { name: 'authorisations', label: 'Distributor letters, permits or credentials you hold', type: 'textarea', optional: true },
            { type: 'heading', label: 'Contact person' },
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', optional: true, autoComplete: 'tel', hint: 'Give a WhatsApp number, an email address, or both.' },
            { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
            { name: 'consent', label: 'The details are true, Healths.ng may check them, and I accept the Source terms.', type: 'check' },
          ]}
        />
      </div>
    </>
  )
}
