/**
 * Runs live 7 days. Each run's answers sit in their own hash, one field per
 * question: three answers land at once, and writing one field cannot lose a
 * neighbour's write the way rewriting one JSON blob would.
 *
 * Falls back to an in-memory map when Redis is not configured (local dev),
 * like rate-limiter.ts.
 */
import {
  ANSWERS_ASK_LOCK_SECONDS,
  ANSWERS_CACHE_TTL_SECONDS,
  ANSWERS_UNSUPPORTED_TTL_SECONDS,
} from '../../../shared/constants.js'
import { getRedis } from '../redis.js'
import type { AnswerRow, AnswerRun, QuestionLanguage, Unsupported } from './types.js'

const hostKey = (host: string, lang: QuestionLanguage) => `answers:v1:host:${host}:${lang}`
const runKey = (runId: string) => `answers:v1:run:${runId}`
const rowsKey = (runId: string) => `answers:v1:rows:${runId}`
const unsupportedKey = (host: string) => `answers:v1:unsupported:${host}`
const lockKey = (runId: string, questionId: string) => `answers:v1:lock:${runId}:${questionId}`

// ── In-memory fallback ────────────────────────────────
const memory = new Map<string, { value: unknown; expiresAt: number }>()

function memGet<T>(key: string): T | null {
  const entry = memory.get(key)
  if (!entry) return null
  if (Date.now() > entry.expiresAt) {
    memory.delete(key)
    return null
  }
  return entry.value as T
}

function memSet(key: string, value: unknown, ttlSeconds: number): void {
  memory.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 })
}

// ── Public API ────────────────────────────────────────
export async function getCachedRunId(host: string, lang: QuestionLanguage): Promise<string | null> {
  const redis = getRedis()
  if (!redis) return memGet<string>(hostKey(host, lang))
  return (await redis.get<string>(hostKey(host, lang))) ?? null
}

export async function saveRun(run: AnswerRun): Promise<void> {
  const ttl = ANSWERS_CACHE_TTL_SECONDS
  const redis = getRedis()
  if (!redis) {
    memSet(runKey(run.id), run, ttl)
    memSet(rowsKey(run.id), {}, ttl)
    memSet(hostKey(run.host, run.language), run.id, ttl)
    return
  }
  await Promise.all([
    redis.set(runKey(run.id), run, { ex: ttl }),
    redis.set(hostKey(run.host, run.language), run.id, { ex: ttl }),
  ])
}

export async function getRun(runId: string): Promise<AnswerRun | null> {
  const redis = getRedis()
  let run: AnswerRun | null
  let stored: Record<string, AnswerRow> | null
  if (!redis) {
    run = memGet<AnswerRun>(runKey(runId))
    stored = memGet<Record<string, AnswerRow>>(rowsKey(runId))
  } else {
    ;[run, stored] = await Promise.all([
      redis.get<AnswerRun>(runKey(runId)),
      redis.hgetall<Record<string, AnswerRow>>(rowsKey(runId)),
    ])
  }
  if (!run || run.version !== 1) return null
  return {
    ...run,
    rows: run.rows.map((row) => (stored?.[row.questionId] ? { ...row, ...stored[row.questionId] } : row)),
  }
}

export async function updateRow(runId: string, row: AnswerRow): Promise<void> {
  const ttl = ANSWERS_CACHE_TTL_SECONDS
  const redis = getRedis()
  if (!redis) {
    const rows = memGet<Record<string, AnswerRow>>(rowsKey(runId)) ?? {}
    memSet(rowsKey(runId), { ...rows, [row.questionId]: row }, ttl)
    return
  }
  await redis.hset(rowsKey(runId), { [row.questionId]: row })
  await redis.expire(rowsKey(runId), ttl)
}

export async function getUnsupported(host: string): Promise<Unsupported | null> {
  const redis = getRedis()
  if (!redis) return memGet<Unsupported>(unsupportedKey(host))
  return (await redis.get<Unsupported>(unsupportedKey(host))) ?? null
}

export async function setUnsupported(host: string, reason: Unsupported): Promise<void> {
  const ttl = ANSWERS_UNSUPPORTED_TTL_SECONDS
  const redis = getRedis()
  if (!redis) {
    memSet(unsupportedKey(host), reason, ttl)
    return
  }
  await redis.set(unsupportedKey(host), reason, { ex: ttl })
}

/** True when this request may ask the question; false while another one is. */
export async function acquireAskLock(runId: string, questionId: string): Promise<boolean> {
  const key = lockKey(runId, questionId)
  const redis = getRedis()
  if (!redis) {
    if (memGet<number>(key) !== null) return false
    memSet(key, 1, ANSWERS_ASK_LOCK_SECONDS)
    return true
  }
  return (await redis.set(key, 1, { nx: true, ex: ANSWERS_ASK_LOCK_SECONDS })) === 'OK'
}

export async function releaseAskLock(runId: string, questionId: string): Promise<void> {
  const key = lockKey(runId, questionId)
  const redis = getRedis()
  if (!redis) {
    memory.delete(key)
    return
  }
  await redis.del(key)
}
