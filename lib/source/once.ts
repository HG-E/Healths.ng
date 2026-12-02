import { Redis } from '@upstash/redis'

// Lets a review link be used one time. With Upstash configured this holds across
// all server instances; without it, each instance remembers on its own and the
// team's check against the request reference is the backstop.

const used = new Map<string, number>()
const redisReady = () => !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)

/** True the first time a key is used. */
export async function once(key: string, seconds: number): Promise<boolean> {
  if (redisReady()) {
    try {
      return (await Redis.fromEnv().set(`once:${key}`, 1, { nx: true, ex: seconds })) === 'OK'
    } catch (error) {
      console.error('One-time key store unavailable:', error)
    }
  }
  if ((used.get(key) ?? 0) > Date.now()) return false
  used.set(key, Date.now() + seconds * 1000)
  return true
}

export async function release(key: string) {
  used.delete(key)
  if (redisReady()) await Redis.fromEnv().del(`once:${key}`).catch(() => {})
}
