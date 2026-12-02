import { track as vercelTrack } from '@vercel/analytics'

// Conversion events (Google Analytics and Vercel Analytics) and a note of where
// the visitor first came from. No personal details are sent in events.

type Props = Record<string, string>

export function track(event: string, props: Props = {}) {
  if (typeof window === 'undefined') return
  const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag
  gtag?.('event', event, props)
  vercelTrack(event, props)
}

const KEY = 'hng_source'

/** Call once per visit: remembers campaign tags or the referring site. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(KEY)) return
    const url = new URL(window.location.href)
    const utm = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => url.searchParams.get(k))
      .filter(Boolean)
      .join(' / ')
    const referrer = document.referrer ? new URL(document.referrer).hostname : ''
    const from = utm || (referrer && referrer !== url.hostname ? referrer : 'direct')
    sessionStorage.setItem(KEY, `${from}, first page ${url.pathname}`.slice(0, 250))
  } catch {}
}

export function visitorSource(): string | undefined {
  try {
    return sessionStorage.getItem(KEY) ?? undefined
  } catch {
    return undefined
  }
}
