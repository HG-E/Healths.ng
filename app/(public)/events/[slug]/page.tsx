import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SourceHeader } from '@/components/source/Parts'
import { BUTTON, TEXT_LINK, Wrap } from '@/components/site/ui'
import { EVENTS_OPEN, getEvent, getEvents } from '@/lib/content/events'
import { SITE } from '@/lib/site'
import { formatDate } from '@/lib/utils/formatDate'
import { buildMetadata } from '@/lib/utils/seo'

interface Props {
  params: Promise<{ slug: string }>
}

// Events drop off by themselves, so each page is refreshed every hour.
export const revalidate = 3600

export function generateStaticParams() {
  return getEvents().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getEvent((await params).slug)
  if (!found) return {}
  const { event, upcoming } = found
  return buildMetadata({
    title: event.title,
    description: `${event.title} on ${formatDate(event.date)}. ${event.details}`,
    path: `/events/${event.slug}`,
    noIndex: !EVENTS_OPEN || !upcoming,
  })
}

const linkLabel = { email: 'Email', phone: 'Call or message', url: 'Sign up on the organiser’s website' } as const

export default async function EventPage({ params }: Props) {
  const { slug } = await params
  const found = getEvent(slug)
  if (!found) notFound()
  const { event, upcoming } = found
  const online = event.format !== 'Online' ? event.format === 'Both' : true
  const inPerson = event.format !== 'Online'

  // Escaping "<" keeps text inside the data from ending the script early.
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.details,
    startDate: event.date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: event.format === 'Online' ? 'https://schema.org/OnlineEventAttendanceMode' : event.format === 'Both' ? 'https://schema.org/MixedEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
    organizer: { '@type': 'Organization', name: event.organiser },
    location: [
      ...(inPerson ? [{ '@type': 'Place', name: event.venue, address: { '@type': 'PostalAddress', streetAddress: event.venue, addressRegion: event.place, addressCountry: 'NG' } }] : []),
      ...(online ? [{ '@type': 'VirtualLocation', url: `https://healths.ng/events/${event.slug}` }] : []),
    ],
    ...(event.cost === 'Free' && { isAccessibleForFree: true }),
  }).replace(/</g, '\\u003c')

  const facts = [
    ['Date', formatDate(event.date, 'EEEE d MMMM yyyy')],
    ['Time', event.time],
    ['Organiser', event.organiser],
    ['Kind of event', event.type],
    ['Where', event.format === 'Online' ? 'Online' : `${event.venue}, ${event.place}${event.format === 'Both' ? ' (and online)' : ''}`],
    ['Cost', event.cost],
  ].filter(([, value]) => value)

  return (
    <>
      {upcoming && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
      <SourceHeader eyebrow="Event" title={event.title} lead={`${formatDate(event.date)} · ${event.organiser}`} crumbs={[{ label: 'Events', href: '/events' }, { label: event.title }]} />
      <Wrap className="grid gap-8 py-8 md:grid-cols-[minmax(0,1fr)_320px] md:py-12">
        <div className="flex min-w-0 flex-col gap-5">
          {!upcoming && <p role="status" className="rounded-xl bg-brand-teal-50 p-4 font-bold text-brand-teal-dark">This event has taken place.</p>}
          <h2 className="font-display text-xl font-extrabold">About the event</h2>
          <p className="whitespace-pre-line break-words text-[17px] leading-relaxed">{event.details}</p>
          {upcoming && (
            <div className="flex flex-col items-start gap-2">
              <h2 className="font-display text-xl font-extrabold">How to join</h2>
              <a
                href={event.link.href}
                {...(event.link.kind === 'url' && { target: '_blank', rel: 'nofollow ugc noopener noreferrer' })}
                className={BUTTON.primary}
              >
                {linkLabel[event.link.kind]}{event.link.kind !== 'url' && ` ${event.link.value}`}
              </a>
              {event.link.kind === 'url' && <p className="text-sm text-brand-slate">This opens the organiser’s own site, which Healths.ng does not run.</p>}
            </div>
          )}
        </div>
        <aside className="flex flex-col gap-5">
          <dl className="grid gap-3 rounded-2xl border bg-white p-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-brand-slate">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-2xl bg-amber-50 p-5 text-sm leading-relaxed">
            <b>Check before you go or pay.</b> We look at each event before it appears, but the organiser runs it, and we cannot promise anything about it. Healths.ng never asks you for money for an event listed here.{' '}
            <a className={TEXT_LINK} href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Report event listing ${event.slug}`)}`}>Report this event</a>.
          </div>
        </aside>
      </Wrap>
    </>
  )
}
