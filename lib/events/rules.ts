// The rules that decide what an event listing may show. No imports, so the tests
// can run this file directly.

export const EVENT_TYPES = ['Conference', 'Training or workshop', 'Free screening or outreach', 'Webinar', 'Meetup', 'Something else'] as const
export const EVENT_FORMATS = ['In person', 'Online', 'Both'] as const
export const EVENT_COSTS = ['Free', 'Paid'] as const

const DATE = /^\d{4}-\d{2}-\d{2}$/

/** A real calendar date written as YYYY-MM-DD (so not 2026-02-31). */
export function isRealDate(value: string | undefined): value is string {
  if (!value || !DATE.test(value)) return false
  const d = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** An event may be sent for checking if it is a real date, today or later, and within a year. */
export function eventDateOk(date: string | undefined, today: string) {
  return isRealDate(date) && isRealDate(today) && date >= today && date <= addDays(today, 366)
}

/** An event is upcoming until the end of its day. A missing or invalid date is never upcoming. */
export function isUpcoming(date: string | undefined, today: string) {
  return isRealDate(date) && isRealDate(today) && date >= today
}

/** Shown only when it is marked published and has not happened yet. */
export function isEventVisible(event: { published?: unknown; date?: string }, today: string) {
  return event.published === true && isUpcoming(event.date, today)
}

/** A file name for an event: lower case letters, numbers and hyphens. */
export function eventSlug(title: string, organiser: string, code: string) {
  const base = `${title} ${organiser}`
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50)
    .replace(/-+$/, '')
  return `${base || 'event'}-${code.toLowerCase().replace(/[^a-z0-9]/g, '').slice(-6)}`
}
