// The rules that decide what a job listing may show. No imports, so the tests
// can run this file directly.

export const CLOSING_CHOICES = ['2 weeks', '1 month', '2 months'] as const

const DAYS: Record<string, number> = { '2 weeks': 14, '1 month': 30, '2 months': 60 }

/** Today's date in Nigeria, as YYYY-MM-DD. */
export function lagosToday(now = new Date()) {
  return now.toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' })
}

const DATE = /^\d{4}-\d{2}-\d{2}$/

function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** The closing date for "2 weeks", "1 month" or "2 months" from `today`. */
export function closesOn(choice: string, today: string) {
  const days = DAYS[choice]
  return days && DATE.test(today) ? addDays(today, days) : null
}

/** A listing with no valid closing date, or one in the past, is never open. */
export function isOpen(closes: string | undefined, today: string) {
  return !!closes && DATE.test(closes) && DATE.test(today) && closes >= today
}

/** Shown only when it is marked published and has not closed. */
export function isVisible(job: { published?: unknown; closes?: string }, today: string) {
  return job.published === true && isOpen(job.closes, today)
}

export type Apply =
  | { kind: 'email'; value: string; href: string }
  | { kind: 'phone'; value: string; href: string }
  | { kind: 'url'; value: string; href: string }

/**
 * Turns "how to apply" into a link only if it is an email address, a phone
 * number or an ordinary https address. Anything else (a script address, a
 * link with a hidden password, a plain sentence) gives null.
 */
export function parseApply(input: string | undefined): Apply | null {
  const value = (input ?? '').trim()
  if (!value || value.length > 300) return null

  if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(value)) return { kind: 'email', value, href: `mailto:${value}` }

  if (/^\+?[\d\s()-]{10,20}$/.test(value)) {
    const digits = value.replace(/\D/g, '')
    if (digits.length >= 10 && digits.length <= 15) return { kind: 'phone', value, href: `tel:${value.startsWith('+') ? '+' : ''}${digits}` }
  }

  if (/^https:\/\//i.test(value)) {
    try {
      const url = new URL(value)
      if (url.protocol !== 'https:' || url.username || url.password || !url.hostname.includes('.')) return null
      return { kind: 'url', value: url.href, href: url.href }
    } catch {
      return null
    }
  }
  return null
}

const FEE_SIGNS: [RegExp, string][] = [
  [/\b(registration|application|processing|training|medical|clearance|admin(istration)?|documentation|interview|placement|uniform|kit)\s+(fee|charge|payment|deposit)s?\b/i, 'asks the applicant to pay a fee'],
  [/\b(pay|send|transfer|deposit)\b[^.\n]{0,40}\b(fee|money|cash|deposit|naira|₦|\$)\b/i, 'asks the applicant to pay or send money'],
  [/\b(western union|moneygram|bitcoin|crypto(currency)?|gift ?cards?)\b/i, 'mentions an unusual way to pay'],
  [/\b(no experience|no qualification)s?\s+(needed|required)\b[^.\n]{0,80}\b(earn|salary|₦|\$)/i, 'promises pay with no experience'],
  [/\b(guaranteed|assured)\s+(job|visa|placement|employment)\b/i, 'guarantees a job, visa or placement'],
]

/** A reason to look closely before approving, or null. It never decides anything. */
export function feeWarning(...texts: (string | undefined)[]): string | null {
  const joined = texts.filter(Boolean).join('\n')
  for (const [pattern, reason] of FEE_SIGNS) if (pattern.test(joined)) return reason
  return null
}

/** A file name for a listing: lower case letters, numbers and hyphens. */
export function slugFor(title: string, employer: string, code: string) {
  const base = `${title} ${employer}`
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50)
    .replace(/-+$/, '')
  return `${base || 'job'}-${code.toLowerCase().replace(/[^a-z0-9]/g, '').slice(-6)}`
}

/** Text safe to show: no control characters, no more than one blank line in a row. */
export function plain(text: string, max: number) {
  return text
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max)
}
