import type { Metadata } from 'next'
import { SourceForm } from '@/components/source/SourceForm'
import { SourceHeader } from '@/components/source/Parts'
import { EVENT_COSTS, EVENT_FORMATS, EVENT_TYPES } from '@/lib/events/rules'
import { PLACES } from '@/lib/source/options'
import { buildMetadata } from '@/lib/utils/seo'

// Not linked from the site yet, and kept out of search results.
export const metadata: Metadata = buildMetadata({
  title: 'Post an event',
  description: 'List a health event. A person checks every event before it appears.',
  path: '/events/post',
  noIndex: true,
})

export default function PostEventPage() {
  return (
    <>
      <SourceHeader
        eyebrow="Healths.ng"
        title="Post an event"
        lead="Tell us about your event. Nothing appears on the website until a person has checked it, and we may change the wording or ask you a question."
        crumbs={[{ label: 'Events', href: '/events' }, { label: 'Post an event' }]}
      />
      <div className="mx-auto max-w-[680px] px-4 py-8 md:py-12">
        <SourceForm
          kind="event"
          endpoint="/api/events"
          title="The event"
          submitLabel="Send for checking"
          successTitle="We have your event."
          successMessage="It is not on the website yet. A person checks every event first. Keep your reference."
          privacyNote="Your name and contact details stay with us. The event details and the way to join are shown publicly once approved."
          fields={[
            { name: 'title', label: 'Name of the event', hint: 'For example: Free blood pressure checks, Ikeja' },
            { name: 'organiser', label: 'Organiser', hint: 'The clinic, society, school or organisation.' },
            { name: 'type', label: 'Kind of event', type: 'select', options: EVENT_TYPES },
            { name: 'format', label: 'Where does it happen?', type: 'select', options: EVENT_FORMATS },
            { name: 'place', label: 'State (if it meets in person)', type: 'select', options: PLACES, optional: true },
            { name: 'venue', label: 'Venue (if it meets in person)', optional: true, hint: 'The name and address of the place.' },
            { name: 'date', label: 'Date', type: 'date', hint: 'Use the first day if it lasts more than one day, and say so below. It comes off the website after this date.' },
            { name: 'time', label: 'Time', optional: true, hint: 'For example: 10:00 am to 2:00 pm' },
            { name: 'details', label: 'About the event', type: 'textarea', hint: 'What happens, who it is for, and anything people must bring.' },
            { name: 'cost', label: 'Is it free?', type: 'select', options: EVENT_COSTS },
            { name: 'link', label: 'How should people sign up or join?', hint: 'An email address, a phone or WhatsApp number, or a web address starting with https://. This is shown to everyone.' },
            { type: 'heading', label: 'How to reach you (not shown publicly)' },
            { name: 'fullName', label: 'Your name', autoComplete: 'name' },
            { name: 'phone', label: 'WhatsApp number', type: 'tel', optional: true, autoComplete: 'tel', hint: 'Give a WhatsApp number, an email address, or both.' },
            { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
            { name: 'allowed', label: 'This is a real event, and the details I gave are true.', type: 'check' },
            { name: 'consent', label: 'Healths.ng may show the event details and the way to join on its website once approved.', type: 'check' },
          ]}
        />
      </div>
    </>
  )
}
