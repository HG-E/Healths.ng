import type { Metadata } from 'next'
import { BadgeCheck, Star } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { spotlightSteps } from '@/components/art/steps-data'
import { LeadForm } from '@/components/site/LeadForm'
import { Eyebrow, Wrap } from '@/components/site/ui'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Get Featured',
  description: 'Apply for a Healths.ng Spotlight, contribute an article, or join our reviewer panel.',
  path: '/get-featured',
})

const interests = {
  spotlight: 'A Spotlight profile',
  contributor: 'Writing for Healths.ng',
  reviewer: 'Joining the reviewer panel',
  training: 'Training and cohorts',
}

interface PageProps {
  searchParams: Promise<{ interest?: string }>
}

export default async function GetFeaturedPage({ searchParams }: PageProps) {
  const { interest } = await searchParams
  // hasOwn: a crafted ?interest=constructor must not reach built-in object properties.
  const selected = interest && Object.hasOwn(interests, interest) ? interests[interest as keyof typeof interests] : interests.spotlight

  return (
    <section className="bg-brand-off-white">
      <Wrap className="grid items-start gap-10 py-10 md:py-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>For licensed health professionals</Eyebrow>
          <h1 className="font-display text-[32px] font-extrabold leading-[1.12] md:text-[46px]">Tell us about your work.</h1>
          <p className="text-[17px] leading-relaxed text-brand-slate md:text-[19px]">
            Apply for a Spotlight, offer to write, or join the reviewer panel. We reply within 24 business hours.
          </p>
          <p className="rounded-xl bg-brand-teal-50 p-5 text-[15px] leading-relaxed text-brand-slate">
            <b className="text-brand-teal-dark">Before anything is published</b> we check your licence with your professional body, and you approve any profile we draft.
          </p>
          <div className="hidden flex-col gap-5 pt-2 lg:flex">
            <h2 className="text-xl font-bold">How a Spotlight works</h2>
            <Steps steps={spotlightSteps} stacked />
            <Scene person="doctor" icons={[Star, BadgeCheck]} says="Tell us about you." />
          </div>
        </div>

        <LeadForm
          key={selected}
          kind="featured"
          title="Apply"
          submitLabel="Send my application"
          successMessage="We have your application and will be in touch within 24 business hours."
          privacyNote="We use your details only to assess your application and contact you about it."
          fields={[
            { name: 'topic', label: 'I am interested in', type: 'select', options: Object.values(interests), defaultValue: selected },
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'profession', label: 'Profession or specialty' },
            { name: 'registration', label: 'Registration body and number' },
            { name: 'city', label: 'City', autoComplete: 'address-level2' },
            { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', autoComplete: 'tel', optional: true },
            { name: 'message', label: 'Anything else we should know', type: 'textarea', optional: true },
          ]}
        />
      </Wrap>
    </section>
  )
}
