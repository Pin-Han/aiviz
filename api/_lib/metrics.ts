import { WAITLIST_KEY } from './waitlist.js'

/**
 * Aggregate-only operational metrics for the daily standup.
 *
 * MCP tool calls are counted in the Redis we already operate (no new
 * store, no PII: tool name + timestamps only, never IPs or URLs).
 * The Pro waitlist summary reads the existing `waitlist:pro` sorted
 * set but returns only the count and the latest join time — member
 * emails are never included in the summary.
 */

export const MCP_TOOL_CALLS_TOTAL_KEY = 'metrics:mcp:tool_calls:total'
export const MCP_TOOL_CALLS_BY_TOOL_KEY = 'metrics:mcp:tool_calls:by_tool'
export const MCP_LAST_CALL_AT_KEY = 'metrics:mcp:last_call_at'

const DAY_KEY_TTL_SECONDS = 400 * 24 * 60 * 60

/** Calendar date in Asia/Taipei (UTC+8), matching the rate limiter's day. */
export function taipeiDateString(now: number = Date.now()): string {
  return new Date(now + 8 * 60 * 60 * 1000).toISOString().slice(0, 10)
}

export function mcpToolCallsDayKey(date: string): string {
  return `metrics:mcp:tool_calls:day:${date}`
}

/** Minimal Redis surface used here, so tests can pass a fake. */
export interface MetricsStore {
  incr: (key: string) => Promise<number>
  hincrby: (key: string, field: string, increment: number) => Promise<number>
  set: (key: string, value: string) => Promise<unknown>
  expire: (key: string, seconds: number) => Promise<number>
  get: (key: string) => Promise<unknown>
  hgetall: (key: string) => Promise<Record<string, unknown> | null>
  zcard: (key: string) => Promise<number>
  zrange: (
    key: string,
    start: number,
    stop: number,
    opts: { rev: true; withScores: true },
  ) => Promise<unknown[]>
}

/**
 * Count one MCP tool call (attempted, rate-limit-approved, known tool).
 * Callers must treat failures as non-fatal: metrics never break a tool.
 */
export async function recordMcpToolCall(
  store: MetricsStore,
  tool: string,
  now: number = Date.now(),
): Promise<void> {
  const dayKey = mcpToolCallsDayKey(taipeiDateString(now))
  const [, dayCount] = await Promise.all([
    store.incr(MCP_TOOL_CALLS_TOTAL_KEY),
    store.incr(dayKey),
    store.hincrby(MCP_TOOL_CALLS_BY_TOOL_KEY, tool, 1),
    store.set(MCP_LAST_CALL_AT_KEY, new Date(now).toISOString()),
  ])
  if (dayCount === 1) await store.expire(dayKey, DAY_KEY_TTL_SECONDS)
}

export interface MetricsSummary {
  generatedAt: string
  mcp: {
    toolCallsTotal: number
    toolCallsToday: number
    /** Asia/Taipei calendar date that toolCallsToday refers to. */
    today: string
    toolCallsByTool: Record<string, number>
    lastCallAt: string | null
  }
  waitlist: {
    count: number
    latestJoinedAt: string | null
  }
}

function toCount(value: unknown): number {
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : 0
}

/** Aggregate counts only — no emails, IPs, URLs, or other PII. */
export async function getMetricsSummary(
  store: MetricsStore,
  now: number = Date.now(),
): Promise<MetricsSummary> {
  const today = taipeiDateString(now)
  const [total, todayCount, byTool, lastCallAt, waitlistCount, latest] = await Promise.all([
    store.get(MCP_TOOL_CALLS_TOTAL_KEY),
    store.get(mcpToolCallsDayKey(today)),
    store.hgetall(MCP_TOOL_CALLS_BY_TOOL_KEY),
    store.get(MCP_LAST_CALL_AT_KEY),
    store.zcard(WAITLIST_KEY),
    // Highest score = latest join. Result is [member, score]; the member
    // is an email and is deliberately dropped, never returned.
    store.zrange(WAITLIST_KEY, 0, 0, { rev: true, withScores: true }),
  ])

  const toolCallsByTool: Record<string, number> = {}
  for (const [tool, count] of Object.entries(byTool ?? {})) {
    toolCallsByTool[tool] = toCount(count)
  }

  const latestScore = toCount(latest?.[1])

  return {
    generatedAt: new Date(now).toISOString(),
    mcp: {
      toolCallsTotal: toCount(total),
      toolCallsToday: toCount(todayCount),
      today,
      toolCallsByTool,
      lastCallAt: typeof lastCallAt === 'string' ? lastCallAt : null,
    },
    waitlist: {
      count: toCount(waitlistCount),
      latestJoinedAt: latestScore > 0 ? new Date(latestScore).toISOString() : null,
    },
  }
}
