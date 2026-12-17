import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getRedis } from './_lib/redis.js'
import { checkRateLimit } from './_lib/rate-limiter.js'
import { getClientIp } from './_lib/client-ip.js'
import { addToWaitlist, normalizeEmail, sanitizeContext } from './_lib/waitlist.js'

/**
 * POST /api/waitlist — Pro waitlist signup (paid-intent experiment).
 * Body: { email, source?, locale?, storeHost? }
 * Stores the email in Redis; duplicates return { ok: true, alreadyJoined: true }.
 * No charge, no account — Pro is not live yet.
 */
export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const email = normalizeEmail(req.body?.email)
  if (!email) {
    res.status(400).json({ error: 'Invalid email' })
    return
  }

  const redis = getRedis()
  if (!redis) {
    res.status(503).json({ error: 'Storage not configured' })
    return
  }

  const rate = await checkRateLimit(getClientIp(req), {
    prefix: 'rate:waitlist',
    perIp: 5,
    global: 200,
  })
  if (!rate.allowed) {
    res.status(429).json({ error: 'Too many requests' })
    return
  }

  try {
    const added = await addToWaitlist(redis, {
      email,
      source: sanitizeContext(req.body?.source) || 'result_page',
      locale: sanitizeContext(req.body?.locale, 16),
      storeHost: sanitizeContext(req.body?.storeHost, 120),
      joinedAt: new Date().toISOString(),
    })
    res.status(added ? 201 : 200).json({ ok: true, alreadyJoined: !added })
  } catch (error) {
    console.error('[waitlist] save failed', error)
    res.status(503).json({ error: 'Storage unavailable' })
  }
}
