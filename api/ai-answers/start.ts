import type { VercelRequest, VercelResponse } from '@vercel/node'
import type { AnswersError, AnswersStartResponse } from '../../shared/ai-answers.js'
import { startRun } from '../_lib/answers/run.js'
import { getClientIp } from '../_lib/client-ip.js'

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' } satisfies AnswersError)
    return
  }

  const { url, locale } = req.body ?? {}
  if (typeof url !== 'string') {
    res.status(400).json({ error: 'invalid_url' } satisfies AnswersError)
    return
  }
  const uiLocale = locale === 'en' ? 'en' : 'zh-TW'

  try {
    const outcome = await startRun({ url, uiLocale, ip: getClientIp(req) })
    switch (outcome.kind) {
      case 'invalid_url':
        res.status(400).json({ error: 'invalid_url' } satisfies AnswersError)
        return
      case 'rate_limited':
        res.status(429).json({ error: 'rate_limited' } satisfies AnswersError)
        return
      case 'storage_unavailable':
        res.status(503).json({ error: 'storage_unavailable' } satisfies AnswersError)
        return
      case 'unsupported':
        res.status(200).json({ unsupported: outcome.reason } satisfies AnswersStartResponse)
        return
      case 'ok':
        res.status(200).json(outcome.view satisfies AnswersStartResponse)
        return
    }
  } catch (error) {
    console.error('[ai-answers/start]', error)
    res.status(500).json({ error: 'server_error' } satisfies AnswersError)
  }
}
