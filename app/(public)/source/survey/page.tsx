import type { Metadata } from 'next'
import { SourceForm } from '@/components/source/SourceForm'
import { SourceHeader } from '@/components/source/Parts'
import { CATEGORIES, DURATIONS, PLACES } from '@/lib/source/options'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Lab needs survey',
  description: 'What has your laboratory struggled to buy or repair? A short survey, open to anyone who works with a lab in Nigeria.',
  path: '/source/survey',
})

export default function SurveyPage() {
  return (
    <>
      <SourceHeader title="What does your lab struggle to get?" lead="About 3 minutes. Your name is not needed. Your answers show us which problems to work on first." crumbs={[{ label: 'Source', href: '/source' }, { label: 'Survey' }]} />
      <div className="mx-auto max-w-[680px] px-4 py-8 md:py-12">
        <SourceForm
          kind="survey"
          title="Lab needs survey"
          submitLabel="Send my answers"
          successTitle="Thank you."
          successMessage="Your answers have reached us."
          privacyNote="Contact details are kept only if you tick a contact box. Findings are published only in summary, without names."
          fields={[
            { name: 'category', label: 'What kind of thing was it?', type: 'select', options: CATEGORIES },
            { name: 'struggle', label: 'What did you last struggle to buy or repair?', type: 'textarea' },
            { name: 'took', label: 'How long did it take?', type: 'select', options: DURATIONS },
            { name: 'wrong', label: 'What went wrong?', type: 'textarea', optional: true },
            { name: 'recommend', label: 'A supplier or engineer you would recommend', type: 'textarea', optional: true, hint: 'Business names only, please, not private phone numbers.' },
            { name: 'place', label: 'Your state', type: 'select', options: PLACES },
            { name: 'role', label: 'Your role', optional: true },
            { type: 'heading', label: 'Only if you want to hear from us' },
            { name: 'fullName', label: 'Name', optional: true, autoComplete: 'name' },
            { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', optional: true, autoComplete: 'tel' },
            { name: 'contactMe', label: 'You may contact me about my answers.', type: 'check', optional: true },
            { name: 'updates', label: 'Send me the findings and Source updates.', type: 'check', optional: true },
            { name: 'consent', label: 'Healths.ng may use my answers to improve Source and report findings in summary.', type: 'check' },
          ]}
        />
      </div>
    </>
  )
}
