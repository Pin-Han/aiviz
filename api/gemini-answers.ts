import type { VercelRequest, VercelResponse } from '@vercel/node'
import type { GeminiAnswersError } from '../shared/gemini-answers.js'
import { GEMINI_ANSWERS_RATE_LIMIT_GLOBAL, GEMINI_ANSWERS_RATE_LIMIT_PER_IP } from '../shared/constants.js'
import { askGemini } from './_lib/gemini-answers.js'
import { normalizeStoreUrl } from './_lib/answers/url.js'
import { getClientIp } from './_lib/client-ip.js'
import { checkRateLimit } from './_lib/rate-limiter.js'

/**
 * One grounded Gemini sample per request. Daily caps keep usage inside the
 * free grounding allowance (5,000 searches/month on Gemini 3 models;
 * per-day free grounded prompts on 2.5): 100 samples/day worst case.
 * Answers are not stored server-side (Gemini terms); the browser keeps a
 * 7-day copy in the asker's own history.
 */
const RATE_LIMIT = {
  prefix: 'rate:gemini-answers',
  perIp: GEMINI_ANSWERS_RATE_LIMIT_PER_IP,
  global: GEMINI_ANSWERS_RATE_LIMIT_GLOBAL,
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' } satisfies GeminiAnswersError)
    return
  }

  const { url, locale } = req.body ?? {}
  const host = typeof url === 'string' ? normalizeStoreUrl(url) : null
  if (!host) {
    res.status(400).json({ error: 'invalid_url' } satisfies GeminiAnswersError)
    return
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    res.status(503).json({ error: 'not_configured' } satisfies GeminiAnswersError)
    return
  }

  const limit = await checkRateLimit(getClientIp(req), RATE_LIMIT)
  if (!limit.allowed) {
    res.status(429).json({ error: 'rate_limited' } satisfies GeminiAnswersError)
    return
  }

  try {
    const result = await askGemini(host, locale === 'en' ? 'en' : 'zh-TW', apiKey)
    if (!result) {
      res.status(502).json({ error: 'upstream_error' } satisfies GeminiAnswersError)
      return
    }
    res.status(200).json(result)
  } catch (error) {
    console.error('[gemini-answers]', error)
    res.status(502).json({ error: 'upstream_error' } satisfies GeminiAnswersError)
  }
}
