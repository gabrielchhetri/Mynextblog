import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let ratelimit: Ratelimit | null = null

function getRatelimiter() {
  if (!ratelimit) {
    if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
      return null // graceful degradation if not configured
    }
    ratelimit = new Ratelimit({
      redis: new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      }),
      limiter: Ratelimit.slidingWindow(20, '1 m'), // 20 requests/min per user
      analytics: false,
    })
  }
  return ratelimit
}

export async function checkRateLimit(userId: string): Promise<{ allowed: boolean; remaining: number }> {
  const limiter = getRatelimiter()
  if (!limiter) return { allowed: true, remaining: 999 }

  const { success, remaining } = await limiter.limit(userId)
  return { allowed: success, remaining }
}
