import type { Metadata } from 'next'
import Link from 'next/link'
import { SourceHeader } from '@/components/source/Parts'
import { ButtonLink, Wrap } from '@/components/site/ui'
import { JOBS_OPEN, getJobs } from '@/lib/content/jobs'
import { formatDate } from '@/lib/utils/formatDate'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Health jobs',
  description: 'Jobs for health workers in Nigeria, checked by Healths.ng before they are listed.',
  path: '/jobs',
  noIndex: !JOBS_OPEN,
})

// Listings close by themselves, so the page is refreshed every hour.
export const revalidate = 3600

export default function JobsPage() {
  const jobs = getJobs()
  return (
    <>
      <SourceHeader
        eyebrow="Healths.ng"
        title="Health jobs"
        lead="Jobs for health workers in Nigeria. A person checks every listing before it appears here."
        crumbs={[{ label: 'Jobs' }]}
      >
        <ButtonLink href="/jobs/post" variant="gold">Post a job</ButtonLink>
      </SourceHeader>
      <Wrap className="py-8 md:py-12">
        {jobs.length === 0 ? (
          <p className="max-w-[560px] text-[17px] leading-relaxed text-brand-slate">No jobs are listed right now. Please check again soon.</p>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {jobs.map((job) => (
              <li key={job.slug}>
                <Link href={`/jobs/${job.slug}`} className="flex h-full flex-col gap-1.5 rounded-2xl border bg-white p-5 hover:border-brand-teal">
                  <span className="font-display text-lg font-bold leading-snug">{job.title}</span>
                  <span className="text-brand-slate">{job.employer} · {job.place}</span>
                  <span className="text-sm text-brand-slate">{[job.workType, `Closes ${formatDate(job.closes)}`].filter(Boolean).join(' · ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Wrap>
    </>
  )
}
