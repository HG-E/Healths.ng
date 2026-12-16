import type { Metadata } from 'next'
import { SourceForm } from '@/components/source/SourceForm'
import { SourceHeader } from '@/components/source/Parts'
import { PLACES, URGENCY, WORKERS, WORK_TYPES } from '@/lib/source/options'
import { buildMetadata } from '@/lib/utils/seo'

// A test page. It is not linked from the site or listed in the sitemap, and it
// asks search engines to skip it. Share the link only with people you choose.
export const metadata: Metadata = buildMetadata({
  title: 'Tell us who you need',
  description: 'Say what role you are hiring for. Asking is free, and you pay only if we help you fill the role.',
  path: '/hire',
  noIndex: true,
})

export default function HirePage() {
  return (
    <>
      <SourceHeader
        eyebrow="Healths.ng"
        title="Tell us who you need"
        lead="Say what role you are hiring for. A person reads every request. Asking is free, and you pay only if we help you fill the role."
        crumbs={[{ label: 'Hiring help' }]}
      />
      <div className="mx-auto max-w-[680px] px-4 py-8 md:py-12">
        <SourceForm
          kind="hiring"
          title="Your request"
          submitLabel="Send request"
          successTitle="We have your request."
          successMessage="Keep your reference. We will contact you using the details you gave."
          privacyNote="We use your details to handle this request. We ask you before sharing your contact details with a candidate."
          fields={[
            { name: 'worker', label: 'What kind of worker?', type: 'select', options: WORKERS },
            { name: 'role', label: 'Describe the role', type: 'textarea', hint: 'For example: a medical laboratory scientist for haematology, three days a week.' },
            { name: 'quantity', label: 'How many people?', optional: true },
            { name: 'workType', label: 'Type of work', type: 'select', options: WORK_TYPES },
            { name: 'place', label: 'Your state', type: 'select', options: PLACES },
            { name: 'urgency', label: 'When do you need them to start?', type: 'select', options: URGENCY },
            { name: 'pay', label: 'What can you pay?', optional: true },
            { type: 'heading', label: 'How to reach you' },
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'organisation', label: 'Clinic, laboratory or organisation', optional: true, autoComplete: 'organization' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', optional: true, autoComplete: 'tel', hint: 'Give a WhatsApp number, an email address, or both.' },
            { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
            { name: 'allowed', label: 'This is a real job, and I will not ask any candidate for a fee.', type: 'check' },
            { name: 'consent', label: 'Healths.ng may use these details to handle my request.', type: 'check' },
          ]}
        />
      </div>
    </>
  )
}
