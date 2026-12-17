import { readAll } from '@/lib/source/data'
import { isOpen, isVisible, lagosToday, parseApply, plain, type Apply } from '@/lib/jobs/rules'

// Approved job listings, kept as files in content/jobs. Nothing waiting for
// approval is ever stored there: this repository is public. A submission reaches
// the team by email, and a listing appears only when the team saves it here
// with "published" ticked. It disappears by itself after its closing date.

/** Switch to true when the jobs pages are linked from the site and ready for search engines. */
export const JOBS_OPEN = false

export interface Job {
  slug: string
  title: string
  employer: string
  worker: string
  workType: string
  place: string
  details: string
  apply: Apply
  postedAt?: string
  closes: string
}

const text = (v: unknown): string | undefined => {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return typeof v === 'string' && v.trim() ? v.trim() : undefined
}

function toJob(slug: string, d: Record<string, unknown>): Job | null {
  if (d.published !== true || !/^[a-z0-9-]+$/.test(slug)) return null
  const title = text(d.title)
  const employer = text(d.employer)
  const place = text(d.place)
  const details = text(d.details)
  const closes = text(d.closes)
  const apply = parseApply(text(d.howToApply))
  // A listing missing any of these is not shown, rather than shown half-filled.
  if (!title || !employer || !place || !details || !closes || !apply) return null
  return {
    slug,
    title: plain(title, 120),
    employer: plain(employer, 120),
    worker: text(d.worker) ?? 'Something else',
    workType: text(d.workType) ?? '',
    place,
    details: plain(details, 2500),
    apply,
    postedAt: text(d.postedAt),
    closes,
  }
}

const all = () => readAll('jobs').flatMap(({ slug, data }) => toJob(slug, data) ?? [])

/** Listings that are approved and still open, newest first. */
export function getJobs(today = lagosToday()): Job[] {
  return all()
    .filter((job) => isVisible({ published: true, closes: job.closes }, today))
    .sort((a, b) => (b.postedAt ?? '').localeCompare(a.postedAt ?? '') || a.title.localeCompare(b.title))
}

/** An approved listing, open or closed. A closed one is shown as closed, so old links still make sense. */
export function getJob(slug: string, today = lagosToday()): { job: Job; open: boolean } | null {
  const job = all().find((j) => j.slug === slug)
  return job ? { job, open: isOpen(job.closes, today) } : null
}
