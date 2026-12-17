import type { Metadata } from 'next'
import { SourceForm } from '@/components/source/SourceForm'
import { SourceHeader } from '@/components/source/Parts'
import { CLOSING_CHOICES } from '@/lib/jobs/rules'
import { PLACES, WORKERS, WORK_TYPES } from '@/lib/source/options'
import { buildMetadata } from '@/lib/utils/seo'

// Not linked from the site yet, and kept out of search results.
export const metadata: Metadata = buildMetadata({
  title: 'Post a job',
  description: 'List a job for health workers. A person checks every listing before it appears.',
  path: '/jobs/post',
  noIndex: true,
})

export default function PostJobPage() {
  return (
    <>
      <SourceHeader
        eyebrow="Healths.ng"
        title="Post a job"
        lead="Tell us about the job. Nothing appears on the website until a person has checked it, and we may change the wording or ask you a question."
        crumbs={[{ label: 'Jobs', href: '/jobs' }, { label: 'Post a job' }]}
      />
      <div className="mx-auto max-w-[680px] px-4 py-8 md:py-12">
        <SourceForm
          kind="job"
          endpoint="/api/jobs"
          title="The job"
          submitLabel="Send for checking"
          successTitle="We have your job post."
          successMessage="It is not on the website yet. A person checks every listing first. Keep your reference."
          privacyNote="Your name and contact details stay with us. The job details and the way to apply are shown publicly once approved."
          fields={[
            { name: 'title', label: 'Job title', hint: 'For example: Medical laboratory scientist' },
            { name: 'employer', label: 'Employer', hint: 'The clinic, laboratory or organisation.' },
            { name: 'worker', label: 'Kind of worker', type: 'select', options: WORKERS },
            { name: 'workType', label: 'Type of work', type: 'select', options: WORK_TYPES },
            { name: 'place', label: 'State where the job is', type: 'select', options: PLACES },
            { name: 'details', label: 'About the job', type: 'textarea', hint: 'What the person will do, the qualification or experience you need, and the pay if you can say.' },
            { name: 'apply', label: 'How should people apply?', hint: 'An email address, a phone or WhatsApp number, or a web address starting with https://. This is shown to everyone.' },
            { name: 'closesIn', label: 'Applications close in', type: 'select', options: CLOSING_CHOICES },
            { type: 'heading', label: 'How to reach you (not shown publicly)' },
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', optional: true, autoComplete: 'tel', hint: 'Give a WhatsApp number, an email address, or both.' },
            { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
            { name: 'allowed', label: 'This is a real job, and I will not ask any applicant to pay a fee.', type: 'check' },
            { name: 'consent', label: 'Healths.ng may show the job details and the way to apply on its website once approved.', type: 'check' },
          ]}
        />
      </div>
    </>
  )
}
