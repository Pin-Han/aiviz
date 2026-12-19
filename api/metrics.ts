import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getRedis } from './_lib/redis.js'
import { getMetricsSummary, type MetricsStore } from './_lib/metrics.js'

/**
 * GET /api/metrics — aggregate-only counters for the daily standup:
 * MCP tool calls (total / today Asia/Taipei / by tool / last call) and
 * Pro waitlist size + latest join time. No emails or other PII, so the
 * GM can read it without logging into Vercel or Redis.
 */
export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const redis = getRedis()
  if (!redis) {
    res.status(503).json({ error: 'Storage not configured' })
    return
  }

  try {
    const summary = await getMetricsSummary(redis as unknown as MetricsStore)
    res.setHeader('Cache-Control', 'no-store')
    res.status(200).json(summary)
  } catch (error) {
    console.error('[metrics] read failed', error)
    res.status(503).json({ error: 'Storage unavailable' })
  }
}
