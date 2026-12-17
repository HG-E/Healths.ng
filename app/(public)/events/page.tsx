import type { Metadata } from 'next'
import Link from 'next/link'
import { SourceHeader } from '@/components/source/Parts'
import { ButtonLink, Wrap } from '@/components/site/ui'
import { EVENTS_OPEN, getEvents } from '@/lib/content/events'
import { formatDate } from '@/lib/utils/formatDate'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Health events',
  description: 'Health events in Nigeria and online, checked by Healths.ng before they are listed.',
  path: '/events',
  noIndex: !EVENTS_OPEN,
})

// Events drop off by themselves after their date, so the page is refreshed every hour.
export const revalidate = 3600

export default function EventsPage() {
  const events = getEvents()
  return (
    <>
      <SourceHeader
        eyebrow="Healths.ng"
        title="Health events"
        lead="Conferences, trainings, free screenings and meetups for health workers and the public. A person checks every event before it appears here."
        crumbs={[{ label: 'Events' }]}
      >
        <ButtonLink href="/events/post" variant="gold">Post an event</ButtonLink>
      </SourceHeader>
      <Wrap className="py-8 md:py-12">
        {events.length === 0 ? (
          <p className="max-w-[560px] text-[17px] leading-relaxed text-brand-slate">No events are listed right now. Please check again soon.</p>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {events.map((e) => (
              <li key={e.slug}>
                <Link href={`/events/${e.slug}`} className="flex h-full flex-col gap-1.5 rounded-2xl border bg-white p-5 hover:border-brand-teal">
                  <span className="text-sm font-bold text-brand-teal-dark">{formatDate(e.date, 'EEE d MMM yyyy')}{e.time && ` · ${e.time}`}</span>
                  <span className="font-display text-lg font-bold leading-snug">{e.title}</span>
                  <span className="text-brand-slate">{e.organiser} · {e.format === 'Online' ? 'Online' : e.place}</span>
                  <span className="text-sm text-brand-slate">{[e.type, e.cost].filter(Boolean).join(' · ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Wrap>
    </>
  )
}
