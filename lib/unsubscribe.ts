import { createHmac, timingSafeEqual } from 'crypto'
import { SITE } from '@/lib/site'

// Unsubscribe links are signed, so nobody can unsubscribe someone else by
// guessing their address. Server only.

const secret = () => process.env.UNSUBSCRIBE_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY

function sign(email: string, key: string) {
  return createHmac('sha256', key).update(`unsubscribe:${email}`).digest('base64url')
}

export function unsubscribeUrl(email: string) {
  const key = secret()
  if (!key) return `${SITE.url}/unsubscribe`
  return `${SITE.url}/unsubscribe?${new URLSearchParams({ email, token: sign(email, key) })}`
}

export function verifyUnsubscribe(email: string, token: string) {
  const key = secret()
  if (!key) return false
  const expected = Buffer.from(sign(email, key))
  const given = Buffer.from(token)
  return given.length === expected.length && timingSafeEqual(given, expected)
}
