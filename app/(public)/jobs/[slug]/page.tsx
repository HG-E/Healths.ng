import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SourceHeader } from '@/components/source/Parts'
import { BUTTON, TEXT_LINK, Wrap } from '@/components/site/ui'
import { JOBS_OPEN, getJob, getJobs } from '@/lib/content/jobs'
import { SITE } from '@/lib/site'
import { formatDate } from '@/lib/utils/formatDate'
import { buildMetadata } from '@/lib/utils/seo'

interface Props {
  params: Promise<{ slug: string }>
}

// Listings close by themselves, so each page is refreshed every hour.
export const revalidate = 3600

export function generateStaticParams() {
  return getJobs().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getJob((await params).slug)
  if (!found) return {}
  const { job, open } = found
  return buildMetadata({
    title: `${job.title} at ${job.employer}`,
    description: `${job.title} in ${job.place}. ${job.details}`,
    path: `/jobs/${job.slug}`,
    noIndex: !JOBS_OPEN || !open,
  })
}

const applyLabel = { email: 'Email', phone: 'Call or message', url: 'Apply on the employer’s website' } as const

export default async function JobPage({ params }: Props) {
  const { slug } = await params
  const found = getJob(slug)
  if (!found) notFound()
  const { job, open } = found

  // Escaping "<" keeps text inside the data from ending the script early.
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.details,
    ...(job.postedAt && { datePosted: job.postedAt }),
    validThrough: job.closes,
    hiringOrganization: { '@type': 'Organization', name: job.employer },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressRegion: job.place, addressCountry: 'NG' } },
  }).replace(/</g, '\\u003c')

  const facts = [
    ['Employer', job.employer],
    ['State', job.place],
    ['Kind of worker', job.worker],
    ['Type of work', job.workType],
    ['Listed', job.postedAt ? formatDate(job.postedAt) : ''],
    ['Applications close', formatDate(job.closes)],
  ].filter(([, value]) => value)

  return (
    <>
      {open && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
      <SourceHeader eyebrow="Job listing" title={job.title} lead={`${job.employer} · ${job.place}`} crumbs={[{ label: 'Jobs', href: '/jobs' }, { label: job.title }]} />
      <Wrap className="grid gap-8 py-8 md:grid-cols-[minmax(0,1fr)_320px] md:py-12">
        <div className="flex min-w-0 flex-col gap-5">
          {!open && <p role="status" className="rounded-xl bg-brand-teal-50 p-4 font-bold text-brand-teal-dark">This listing has closed.</p>}
          <h2 className="font-display text-xl font-extrabold">About the job</h2>
          <p className="whitespace-pre-line break-words text-[17px] leading-relaxed">{job.details}</p>
          {open && (
            <div className="flex flex-col items-start gap-2">
              <h2 className="font-display text-xl font-extrabold">How to apply</h2>
              <a
                href={job.apply.href}
                {...(job.apply.kind === 'url' && { target: '_blank', rel: 'nofollow ugc noopener noreferrer' })}
                className={BUTTON.primary}
              >
                {applyLabel[job.apply.kind]}{job.apply.kind !== 'url' && ` ${job.apply.value}`}
              </a>
              {job.apply.kind === 'url' && <p className="text-sm text-brand-slate">This opens the employer’s own site, which Healths.ng does not run.</p>}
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
            <b>Never pay to get a job.</b> Healths.ng does not ask applicants for money, and no genuine employer listed here should. We check each listing before it appears, but we cannot promise anything about an employer.{' '}
            <a className={TEXT_LINK} href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Report job listing ${job.slug}`)}`}>Report this listing</a>.
          </div>
        </aside>
      </Wrap>
    </>
  )
}
