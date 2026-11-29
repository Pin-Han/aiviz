/**
 * Runs live 7 days. Each run's answers sit in their own hash, one field per
 * question: three answers land at once, and writing one field cannot lose a
 * neighbour's write the way rewriting one JSON blob would.
 *
 * Falls back to an in-memory map when Redis is not configured (local dev) or fails (e.g. a suspended database), like rate-limiter.ts.
 */
import {
  ANSWERS_ASK_LOCK_SECONDS,
  ANSWERS_CACHE_TTL_SECONDS,
  ANSWERS_UNSUPPORTED_TTL_SECONDS,
} from '../../../shared/constants.js'
import type { Redis } from '@upstash/redis'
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

let warned = false

/**
 * Run a Redis command, or the in-memory equivalent when Redis is not
 * configured or fails (a suspended database answers every command with an
 * error). Same idea as rate-limiter.ts: degrade, never 500.
 */
async function withRedis<T>(redisOp: (redis: Redis) => Promise<T>, memOp: () => T): Promise<T> {
  const redis = getRedis()
  if (!redis) return memOp()
  try {
    return await redisOp(redis)
  } catch (error) {
    if (!warned) {
      warned = true
      console.warn('[answers/store] Redis unavailable, using memory:', error instanceof Error ? error.message : error)
    }
    return memOp()
  }
}

// ── Public API ────────────────────────────────────────
/**
 * Whether a run can be carried from start to ask. start and ask are separate
 * functions, so the memory fallback cannot bridge them in production: when
 * Redis is configured but failing, the check is unavailable. Without Redis
 * (local dev) one process serves both, so memory is fine.
 */
export async function storageAvailable(): Promise<boolean> {
  const redis = getRedis()
  if (!redis) return true
  try {
    await redis.get('answers:v1:health')
    return true
  } catch {
    return false
  }
}

export async function getCachedRunId(host: string, lang: QuestionLanguage): Promise<string | null> {
  return withRedis(
    async (redis) => (await redis.get<string>(hostKey(host, lang))) ?? null,
    () => memGet<string>(hostKey(host, lang)),
  )
}

export async function saveRun(run: AnswerRun): Promise<void> {
  const ttl = ANSWERS_CACHE_TTL_SECONDS
  await withRedis(
    async (redis) => {
      await Promise.all([
        redis.set(runKey(run.id), run, { ex: ttl }),
        redis.set(hostKey(run.host, run.language), run.id, { ex: ttl }),
      ])
    },
    () => {
      memSet(runKey(run.id), run, ttl)
      memSet(rowsKey(run.id), {}, ttl)
      memSet(hostKey(run.host, run.language), run.id, ttl)
    },
  )
}

export async function getRun(runId: string): Promise<AnswerRun | null> {
  const [run, stored] = await withRedis<[AnswerRun | null, Record<string, AnswerRow> | null]>(
    async (redis) =>
      Promise.all([
        redis.get<AnswerRun>(runKey(runId)),
        redis.hgetall<Record<string, AnswerRow>>(rowsKey(runId)),
      ]),
    () => [memGet<AnswerRun>(runKey(runId)), memGet<Record<string, AnswerRow>>(rowsKey(runId))],
  )
  if (!run || run.version !== 1) return null
  return {
    ...run,
    rows: run.rows.map((row) => (stored?.[row.questionId] ? { ...row, ...stored[row.questionId] } : row)),
  }
}

export async function updateRow(runId: string, row: AnswerRow): Promise<void> {
  const ttl = ANSWERS_CACHE_TTL_SECONDS
  await withRedis(
    async (redis) => {
      await redis.hset(rowsKey(runId), { [row.questionId]: row })
      await redis.expire(rowsKey(runId), ttl)
    },
    () => {
      const rows = memGet<Record<string, AnswerRow>>(rowsKey(runId)) ?? {}
      memSet(rowsKey(runId), { ...rows, [row.questionId]: row }, ttl)
    },
  )
}

export async function getUnsupported(host: string): Promise<Unsupported | null> {
  return withRedis(
    async (redis) => (await redis.get<Unsupported>(unsupportedKey(host))) ?? null,
    () => memGet<Unsupported>(unsupportedKey(host)),
  )
}

export async function setUnsupported(host: string, reason: Unsupported): Promise<void> {
  const ttl = ANSWERS_UNSUPPORTED_TTL_SECONDS
  await withRedis(
    async (redis) => {
      await redis.set(unsupportedKey(host), reason, { ex: ttl })
    },
    () => memSet(unsupportedKey(host), reason, ttl),
  )
}

/** True when this request may ask the question; false while another one is. */
export async function acquireAskLock(runId: string, questionId: string): Promise<boolean> {
  const key = lockKey(runId, questionId)
  return withRedis(
    async (redis) => (await redis.set(key, 1, { nx: true, ex: ANSWERS_ASK_LOCK_SECONDS })) === 'OK',
    () => {
      if (memGet<number>(key) !== null) return false
      memSet(key, 1, ANSWERS_ASK_LOCK_SECONDS)
      return true
    },
  )
}

export async function releaseAskLock(runId: string, questionId: string): Promise<void> {
  const key = lockKey(runId, questionId)
  await withRedis(
    async (redis) => {
      await redis.del(key)
    },
    () => {
      memory.delete(key)
    },
  )
}
