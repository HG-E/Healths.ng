import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { LeadForm } from '@/components/site/LeadForm'
import { Eyebrow, Wrap } from '@/components/site/ui'
import { getSiteSettings } from '@/lib/content/site'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Free Digital Presence Review',
  description: 'See how patients and partners find your healthcare organisation online, and what to fix first. A free one-page action plan, no obligation.',
  path: '/free-review',
})

export const revalidate = 3600

const checks = [
  { title: 'Google search and Maps.', body: 'Do you appear when people look for your service in your city?' },
  { title: 'Your website on a phone.', body: 'Speed, clarity, and whether a visitor can book or call.' },
  { title: 'Social pages.', body: 'Are they active, consistent and professional?' },
  { title: 'Trust signals.', body: 'Credentials, reviews, named people and clear contact details.' },
  { title: 'Your first three fixes.', body: 'Ranked by effort and likely effect, in plain language.' },
]

const steps = [
  'You send the form. We confirm on WhatsApp within 24 business hours.',
  'We review and send your one-page plan.',
  'A 15-minute call to walk through it. You decide what happens next.',
]

export default function FreeReviewPage() {
  const { reviewPreparer } = getSiteSettings()

  return (
    <section className="bg-brand-off-white">
      <Wrap className="grid items-start gap-10 py-10 md:pb-24 md:pt-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Eyebrow>Free · No obligation</Eyebrow>
            <h1 className="font-display text-[32px] font-extrabold leading-[1.12] md:text-[46px]">
              See how patients and partners find you online, and what to fix first.
            </h1>
            <p className="text-[17px] leading-relaxed text-brand-slate md:text-[19px]">
              We review your online presence and send a one-page action plan in 2 business days. It is yours to keep, whether or not you work with us.
            </p>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border bg-white p-7">
            <h2 className="text-xl font-bold">What we check</h2>
            <ul className="flex flex-col gap-4">
              {checks.map(({ title, body }) => (
                <li key={title} className="flex items-start gap-3 leading-normal">
                  <Check size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span><b>{title}</b> {body}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3.5">
            <h2 className="text-xl font-bold">What happens next</h2>
            <ol className="grid gap-3.5 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step} className="flex flex-col gap-1.5 rounded-xl bg-brand-teal-50 p-[18px]">
                  <b className="font-display text-[22px] text-brand-teal-dark">{i + 1}</b>
                  <span className="text-[15px] leading-normal">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {reviewPreparer && <p className="border-t pt-6 text-[15px] leading-normal text-brand-slate">{reviewPreparer}</p>}
        </div>

        <LeadForm
          kind="review"
          title="Get my free review"
          submitLabel="Send my free review request"
          successMessage="We have your request and will confirm on WhatsApp within 24 business hours."
          privacyNote="We use your details only to prepare your review and contact you about it. No spam."
          fields={[
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'organization', label: 'Organisation or practice', autoComplete: 'organization' },
            { name: 'profile', label: 'What best describes you?', type: 'select', options: ['Hospital or clinic', 'Laboratory', 'Researcher or academic', 'Association or conference', 'Health-tech founder', 'Other'] },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', autoComplete: 'tel' },
            { name: 'link', label: 'Website or social link', optional: true },
          ]}
        />
      </Wrap>
    </section>
  )
}
