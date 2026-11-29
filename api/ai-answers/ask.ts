import type { VercelRequest, VercelResponse } from '@vercel/node'
import type { AnswersError } from '../../shared/ai-answers.js'
import { QUESTION_IDS } from '../_lib/answers/questions.js'
import { askOne } from '../_lib/answers/run.js'
import { getClientIp } from '../_lib/client-ip.js'

const RUN_ID = /^[0-9a-f-]{36}$/

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' } satisfies AnswersError)
    return
  }

  const { runId, questionId } = req.body ?? {}
  if (typeof runId !== 'string' || !RUN_ID.test(runId) || typeof questionId !== 'string' || !QUESTION_IDS.has(questionId)) {
    res.status(400).json({ error: 'bad_request' } satisfies AnswersError)
    return
  }

  try {
    const row = await askOne(runId, questionId, getClientIp(req))
    if (row === 'rate_limited') {
      res.status(429).json({ error: 'rate_limited' } satisfies AnswersError)
      return
    }
    if (!row) {
      res.status(404).json({ error: 'not_found' } satisfies AnswersError)
      return
    }
    res.status(200).json(row)
  } catch (error) {
    console.error('[ai-answers/ask]', error)
    res.status(500).json({ error: 'server_error' } satisfies AnswersError)
  }
}
