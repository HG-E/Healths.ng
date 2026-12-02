import type { Metadata } from 'next'
import { SourceForm } from '@/components/source/SourceForm'
import { SourceHeader } from '@/components/source/Parts'
import { CATEGORIES, PLACES, URGENCY } from '@/lib/source/options'
import { getSupplier } from '@/lib/source/data'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Request laboratory help',
  description: 'Tell us the laboratory equipment, repair, supply or service you need. Asking is free.',
  path: '/source/request',
})

export default async function RequestPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams
  const category = CATEGORIES.find((c) => c.value === query.category)?.value
  const supplier = typeof query.supplier === 'string' ? getSupplier(query.supplier) : undefined

  return (
    <>
      <SourceHeader title="Request help" lead="Say what you need. A person reads every request. Asking is free." crumbs={[{ label: 'Source', href: '/source' }, { label: 'Request help' }]} />
      <div className="mx-auto max-w-[680px] px-4 py-8 md:py-12">
        <SourceForm
          key={`${category}-${supplier?.slug}`}
          kind="request"
          title="Your request"
          submitLabel="Send request"
          successTitle="We have your request."
          successMessage="Keep your reference. We will contact you using the details you gave."
          privacyNote="We use your details to handle this request. We ask you before sharing your contact details with a supplier."
          fields={[
            { name: 'category', label: 'Category', type: 'select', options: CATEGORIES, defaultValue: category },
            { name: 'item', label: 'What do you need?', hint: 'For example: autoclave repair, or a binocular microscope' },
            { name: 'details', label: 'Model, specification or fault', type: 'textarea', optional: true },
            { name: 'quantity', label: 'Quantity', optional: true },
            { name: 'place', label: 'Your state', type: 'select', options: PLACES },
            { name: 'urgency', label: 'How soon?', type: 'select', options: URGENCY },
            { name: 'budget', label: 'Budget', optional: true },
            ...(supplier ? [{ name: 'supplier', label: 'Supplier you are asking about', defaultValue: supplier.name, optional: true }] : []),
            { type: 'heading', label: 'How to reach you' },
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'organisation', label: 'Laboratory or organisation', optional: true, autoComplete: 'organization' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', optional: true, autoComplete: 'tel', hint: 'Give a WhatsApp number, an email address, or both.' },
            { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
            { name: 'allowed', label: 'My request is not for microbes, strains, clinical samples or controlled chemicals.', type: 'check' },
            { name: 'consent', label: 'Healths.ng may use these details to handle my request.', type: 'check' },
            { name: 'updates', label: 'Also send me Source updates.', type: 'check', optional: true },
          ]}
        />
      </div>
    </>
  )
}
