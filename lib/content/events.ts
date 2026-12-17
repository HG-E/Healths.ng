import { readAll } from '@/lib/source/data'
import { lagosToday, parseApply, plain, type Apply } from '@/lib/jobs/rules'
import { isEventVisible, isRealDate, isUpcoming } from '@/lib/events/rules'

// Approved events, kept as files in content/events. Nothing waiting for approval
// is ever stored there: this repository is public. A submission reaches the team
// by email, and an event appears only when the team saves it here with
// "published" ticked. It disappears by itself after its date.

/** Switch to true when the events pages are linked from the site and ready for search engines. */
export const EVENTS_OPEN = false

export interface HealthEvent {
  slug: string
  title: string
  organiser: string
  type: string
  format: string
  place: string
  venue: string
  date: string
  time: string
  details: string
  cost: string
  link: Apply
  postedAt?: string
}

const text = (v: unknown): string | undefined => {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return typeof v === 'string' && v.trim() ? v.trim() : undefined
}

function toEvent(slug: string, d: Record<string, unknown>): HealthEvent | null {
  if (d.published !== true || !/^[a-z0-9-]+$/.test(slug)) return null
  const title = text(d.title)
  const organiser = text(d.organiser)
  const details = text(d.details)
  const date = text(d.date)
  const format = text(d.format) ?? 'In person'
  const place = text(d.place) ?? ''
  const venue = text(d.venue) ?? ''
  const link = parseApply(text(d.link))
  if (!title || !organiser || !details || !isRealDate(date) || !link) return null
  // An event that meets in person must say where.
  if (format !== 'Online' && (!place || !venue)) return null
  return {
    slug,
    title: plain(title, 120),
    organiser: plain(organiser, 120),
    type: text(d.type) ?? 'Something else',
    format,
    place,
    venue: plain(venue, 200),
    date,
    time: plain(text(d.time) ?? '', 40),
    details: plain(details, 2500),
    cost: text(d.cost) ?? '',
    link,
    postedAt: text(d.postedAt),
  }
}

const all = () => readAll('events').flatMap(({ slug, data }) => toEvent(slug, data) ?? [])

/** Events that are approved and not yet over, soonest first. */
export function getEvents(today = lagosToday()): HealthEvent[] {
  return all()
    .filter((e) => isEventVisible({ published: true, date: e.date }, today))
    .sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title))
}

/** An approved event, upcoming or past. A past one is shown as over, so old links still make sense. */
export function getEvent(slug: string, today = lagosToday()): { event: HealthEvent; upcoming: boolean } | null {
  const event = all().find((e) => e.slug === slug)
  return event ? { event, upcoming: isUpcoming(event.date, today) } : null
}
