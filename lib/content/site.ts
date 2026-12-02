import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

// Readers for the Keystatic content that is not an article. Everything here is
// optional: pages hide a block until its content exists.

const CONTENT = path.join(process.cwd(), 'content')

type Data = Record<string, unknown>

const text = (v: unknown): string | undefined => {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return typeof v === 'string' && v.trim() ? v.trim() : undefined
}

function readYaml(file: string): Data {
  if (!fs.existsSync(file)) return {}
  return matter(`---\n${fs.readFileSync(file, 'utf-8')}\n---`).data
}

function entries(dir: string): string[] {
  const full = path.join(CONTENT, dir)
  return fs.existsSync(full) ? fs.readdirSync(full) : []
}

export interface Reviewer {
  slug: string
  name: string
  credential?: string
  details?: string
  registration?: string
  photo?: string
}

export function getReviewers(): Reviewer[] {
  return entries('reviewers')
    .map((entry) => {
      const slug = entry.replace(/\.yaml$/, '')
      const file = entry.endsWith('.yaml') ? entry : `${entry}/index.yaml`
      const d = readYaml(path.join(CONTENT, 'reviewers', file))
      return {
        slug,
        name: text(d.name) ?? '',
        credential: text(d.credential),
        details: text(d.details),
        registration: text(d.registration),
        photo: text(d.photo),
      }
    })
    .filter((r) => r.name)
    .sort((a, b) => a.name.localeCompare(b.name))
}

export function getReviewer(slug?: string): Reviewer | undefined {
  return slug ? getReviewers().find((r) => r.slug === slug) : undefined
}

export interface Spotlight {
  slug: string
  name: string
  specialty?: string
  city?: string
  portrait?: string
  quote?: string
  oneLine?: string
  summary?: string
  registrationVerified: boolean
  registration?: string
  sponsored: boolean
  publishedAt?: string
  content: string
}

export function getSpotlights(): Spotlight[] {
  return entries('spotlights')
    .flatMap((slug) => {
      const file = path.join(CONTENT, 'spotlights', slug, 'index.mdx')
      if (!fs.existsSync(file)) return []
      const { data: d, content } = matter(fs.readFileSync(file, 'utf-8'))
      return [
        {
          slug,
          name: text(d.name) ?? slug,
          specialty: text(d.specialty),
          city: text(d.city),
          portrait: text(d.portrait),
          quote: text(d.quote),
          oneLine: text(d.oneLine),
          summary: text(d.summary),
          registrationVerified: d.registrationVerified === true,
          registration: text(d.registration),
          sponsored: d.sponsored === true,
          publishedAt: text(d.publishedAt),
          content,
        },
      ]
    })
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
}

const SETTING_KEYS = [
  'founderNote', 'founderPhoto', 'ourStory', 'editorialSources', 'editorialCorrections',
  'editorialIndependence', 'spotlightPolicy', 'reviewPreparer', 'facilitatorPhoto',
  'cohortLinkedIn', 'cohortResearch', 'cohortLiteracy', 'cohortMarketing',
  'asmScreenshot', 'asmResult', 'asmQuote', 'asmQuoteBy',
] as const

export type SiteSettings = Partial<Record<(typeof SETTING_KEYS)[number], string>> & {
  team: { name: string; role?: string; bio?: string; photo?: string }[]
}

export function getSiteSettings(): SiteSettings {
  const d = readYaml(path.join(CONTENT, 'site', 'settings.yaml'))
  const team = (Array.isArray(d.team) ? (d.team as Data[]) : [])
    .map((m) => ({ name: text(m.name) ?? '', role: text(m.role), bio: text(m.bio), photo: text(m.photo) }))
    .filter((m) => m.name)
  const settings: SiteSettings = { team }
  for (const key of SETTING_KEYS) settings[key] = text(d[key])
  return settings
}
