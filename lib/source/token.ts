import { createHash, createHmac, randomBytes, timingSafeEqual } from 'crypto'

// Review invitations and the team key. Server only. Both features stay switched
// off until their secrets are set, and neither falls back to another secret.

const INVITE_DAYS = 30
const MIN_SECRET = 24

const secret = () => {
  const value = process.env.SOURCE_SECRET ?? ''
  return value.length >= MIN_SECRET ? value : null
}

export interface Invite {
  supplier: string
  reference: string
  expires: number
}

const sign = (payload: string, key: string) => createHmac('sha256', key).update(`source-review:${payload}`).digest('base64url')

const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b)

export function createInvite(supplier: string, reference: string, now = Date.now()): string | null {
  const key = secret()
  if (!key) return null
  const invite: Invite = { supplier, reference, expires: now + INVITE_DAYS * 86_400_000 }
  const payload = Buffer.from(JSON.stringify(invite)).toString('base64url')
  return `${payload}.${sign(payload, key)}`
}

export function readInvite(token: string, now = Date.now()): Invite | null {
  const key = secret()
  const [payload, signature, extra] = token.split('.')
  if (!key || !payload || !signature || extra !== undefined) return null
  if (!same(Buffer.from(signature), Buffer.from(sign(payload, key)))) return null
  try {
    const invite = JSON.parse(Buffer.from(payload, 'base64url').toString()) as Invite
    return invite.expires > now ? invite : null
  } catch {
    return null
  }
}

export const teamKeyEnabled = () => (process.env.SOURCE_TEAM_KEY ?? '').length >= MIN_SECRET && !!secret()

export function checkTeamKey(given: string) {
  if (!teamKeyEnabled()) return false
  const hash = (v: string) => createHash('sha256').update(v).digest()
  return same(hash(given), hash(process.env.SOURCE_TEAM_KEY!))
}

/** A short code a buyer can quote, e.g. HNGS-7F3K9Q. */
export function newReference() {
  const alphabet = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'
  return `HNGS-${Array.from(randomBytes(6), (b) => alphabet[b % alphabet.length]).join('')}`
}
