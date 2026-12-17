import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

// Suppliers and buyer reviews, edited in Keystatic. Nothing is shown until it
// is marked as published.

const CONTENT = path.join(process.cwd(), 'content')
type Data = Record<string, unknown>

const text = (v: unknown): string | undefined => {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return typeof v === 'string' && v.trim() ? v.trim() : undefined
}
const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(text).filter((x): x is string => !!x) : [])

export function readAll(dir: string): { slug: string; data: Data }[] {
  const full = path.join(CONTENT, dir)
  if (!fs.existsSync(full)) return []
  return fs.readdirSync(full).flatMap((entry) => {
    const file = entry.endsWith('.yaml') ? path.join(full, entry) : path.join(full, entry, 'index.yaml')
    if (!fs.existsSync(file)) return []
    try {
      return [{ slug: entry.replace(/\.yaml$/, ''), data: matter(`---\n${fs.readFileSync(file, 'utf-8')}\n---`).data }]
    } catch (error) {
      // One badly typed file must not take the whole directory down.
      console.error(`Could not read ${dir}/${entry}:`, error)
      return []
    }
  })
}

/** Only ordinary web addresses become links. */
export function safeWebsite(value?: string) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined
  } catch {
    return undefined
  }
}

export interface Check {
  what: string
  how?: string
  date: string
}

export interface Review {
  slug: string
  supplier: string
  rating: number
  onTime: boolean
  asDescribed: boolean
  comment?: string
  reviewer?: string
  date?: string
}

export interface Supplier {
  slug: string
  name: string
  summary?: string
  categories: string[]
  places: string[]
  website?: string
  founding: boolean
  sponsored: boolean
  checks: Check[]
  reviews: Review[]
}

export function getReviews(): Review[] {
  return readAll('source-reviews')
    .flatMap(({ slug, data: d }) => {
      const rating = Number(d.rating)
      const supplier = text(d.supplier)
      if (d.published !== true || !supplier || !Number.isInteger(rating) || rating < 1 || rating > 5) return []
      return [{ slug, supplier, rating, onTime: d.onTime === true, asDescribed: d.asDescribed === true, comment: text(d.comment), reviewer: text(d.reviewer), date: text(d.date) }]
    })
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}

export function getSuppliers(): Supplier[] {
  const reviews = getReviews()
  return readAll('suppliers')
    .flatMap(({ slug, data: d }) => {
      const name = text(d.name)
      if (d.published !== true || !name) return []
      // A check without a date is a claim, not a check, so it is not shown.
      const checks = (Array.isArray(d.checks) ? (d.checks as Data[]) : []).flatMap((c) => {
        const what = text(c.what)
        const date = text(c.date)
        return what && date ? [{ what, date, how: text(c.how) }] : []
      })
      return [{ slug, name, summary: text(d.summary), categories: list(d.categories), places: list(d.places), website: safeWebsite(text(d.website)), founding: d.founding === true, sponsored: d.sponsored === true, checks, reviews: reviews.filter((r) => r.supplier === slug) }]
    })
    // Sponsorship never changes the order: most checks first, then name.
    .sort((a, b) => b.checks.length - a.checks.length || a.name.localeCompare(b.name))
}

export const getSupplier = (slug: string) => getSuppliers().find((s) => s.slug === slug)
