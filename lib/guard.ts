import { NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'

// Abuse protection for the public form endpoints: same-site requests only, a
// size cap and a per-visitor rate limit. With Upstash configured the limit is
// shared by all server instances; without it, each instance counts on its own.

const MAX_BODY_BYTES = 20_000
const WINDOW_SECONDS = 600

const memory = new Map<string, { count: number; resetAt: number }>()

async function hits(key: string): Promise<number> {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const redis = Redis.fromEnv()
      // Create the key with its expiry first, so a counter can never last forever.
      await redis.set(key, 0, { nx: true, ex: WINDOW_SECONDS })
      return await redis.incr(key)
    } catch (error) {
      console.error('Rate limit store unavailable:', error)
    }
  }
  const now = Date.now()
  const entry = memory.get(key)
  if (!entry || entry.resetAt <= now) {
    if (memory.size > 5000) memory.clear()
    memory.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 })
    return 1
  }
  return ++entry.count
}

const refuse = (error: string, status: number) => NextResponse.json({ error }, { status })

/** Returns a response to send back when the request must be refused. */
export async function guard(request: Request, name: string, limit = 5): Promise<NextResponse | null> {
  // Browsers always send Origin with a POST, so a request without one is a script.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  let originHost = ''
  try {
    originHost = new URL(request.headers.get('origin') ?? '').host
  } catch {}
  if (!originHost || originHost !== host) return refuse('This request is not allowed.', 403)

  const body = await request.clone().arrayBuffer()
  if (body.byteLength > MAX_BODY_BYTES) return refuse('That message is too long.', 413)

  // On Vercel these headers are set by the platform and cannot be forged.
  const ip =
    request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if ((await hits(`rl:${name}:${ip}`)) > limit) {
    return refuse('Too many attempts. Please wait a few minutes and try again.', 429)
  }
  return null
}
