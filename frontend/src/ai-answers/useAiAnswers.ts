import { useCallback, useRef, useState } from 'react'
import type {
  AnswerRow,
  AnswersErrorCode,
  AnswersRunView,
  AnswersStartResponse,
  Unsupported,
} from '@aiviz/shared/ai-answers.js'
import { ANSWERS_MAX_ATTEMPTS } from '@aiviz/shared/constants.js'

const API_BASE = import.meta.env.VITE_API_URL ?? ''
const CONCURRENCY = 3

export type AiAnswersState =
  | { status: 'idle' }
  | { status: 'starting' }
  | { status: 'asking'; run: AnswersRunView }
  | { status: 'done'; run: AnswersRunView }
  | { status: 'unsupported'; reason: Unsupported }
  | { status: 'error'; code: AnswersErrorCode | 'network' }

function withRows(run: AnswersRunView, rows: AnswerRow[]): AiAnswersState {
  const next = { ...run, rows }
  return { status: rows.some((r) => r.state === 'pending') ? 'asking' : 'done', run: next }
}

/**
 * Start a check, then ask every pending question, three at a time. Each
 * answer is filled into its card as it arrives. A newer start or a reset
 * makes in-flight answers from the older run drop silently.
 */
export function useAiAnswers(locale: string) {
  const [state, setState] = useState<AiAnswersState>({ status: 'idle' })
  const generation = useRef(0)

  const patchRow = useCallback((gen: number, questionId: string, patch: Partial<AnswerRow>) => {
    setState((prev) => {
      if (gen !== generation.current) return prev
      if (prev.status !== 'asking' && prev.status !== 'done') return prev
      const rows = prev.run.rows.map((r) => (r.questionId === questionId ? { ...r, ...patch } : r))
      return withRows(prev.run, rows)
    })
  }, [])

  const askRow = useCallback(async (gen: number, runId: string, questionId: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/ai-answers/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ runId, questionId }),
      })
      if (!res.ok) throw new Error(`http_${res.status}`)
      const row = (await res.json()) as AnswerRow
      patchRow(gen, questionId, row)
    } catch (error) {
      patchRow(gen, questionId, {
        state: 'error',
        error: error instanceof Error ? error.message : 'network',
      })
    }
  }, [patchRow])

  const askAll = useCallback(async (gen: number, run: AnswersRunView) => {
    const queue = run.rows.filter((r) => r.state === 'pending').map((r) => r.questionId)
    const worker = async () => {
      while (queue.length > 0) {
        if (gen !== generation.current) return
        const questionId = queue.shift()!
        await askRow(gen, run.runId, questionId)
      }
    }
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker))
  }, [askRow])

  const start = useCallback(async (url: string) => {
    const gen = ++generation.current
    setState({ status: 'starting' })

    let res: Response
    let body: unknown
    try {
      res = await fetch(`${API_BASE}/api/ai-answers/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, locale }),
      })
      body = await res.json().catch(() => null)
    } catch {
      if (gen === generation.current) setState({ status: 'error', code: 'network' })
      return
    }
    if (gen !== generation.current) return

    if (!res.ok) {
      const code = (body as { error?: AnswersErrorCode } | null)?.error ?? 'network'
      setState({ status: 'error', code })
      return
    }

    if (typeof body !== 'object' || body === null) {
      setState({ status: 'error', code: 'network' })
      return
    }
    const data = body as AnswersStartResponse
    if ('unsupported' in data) {
      setState({ status: 'unsupported', reason: data.unsupported })
      return
    }

    // A cached run may hold failed rows: ask those again, unless the server
    // has already used up their attempts (it would only return them as is).
    const rows = data.rows.map((r) =>
      r.state === 'error' && (r.attempts ?? 0) < ANSWERS_MAX_ATTEMPTS
        ? { ...r, state: 'pending' as const, error: undefined }
        : r,
    )
    const run = { ...data, rows }
    setState(withRows(run, rows))
    await askAll(gen, run)
  }, [askAll, locale])

  // Latest state for event handlers; setState updaters are not guaranteed to
  // run synchronously, so retry reads the run from here instead.
  const stateRef = useRef(state)
  stateRef.current = state

  const retry = useCallback((questionId: string) => {
    const current = stateRef.current
    if (current.status !== 'asking' && current.status !== 'done') return
    const gen = generation.current
    patchRow(gen, questionId, { state: 'pending', error: undefined })
    void askRow(gen, current.run.runId, questionId)
  }, [askRow, patchRow])

  const reset = useCallback(() => {
    generation.current++
    setState({ status: 'idle' })
  }, [])

  return { state, start, retry, reset }
}
