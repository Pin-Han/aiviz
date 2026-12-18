export const SCORE_MAX_ACCESSIBILITY = 30
export const SCORE_MAX_BASIC = 80
export const SCORE_MAX_ADVANCED = 20
export const SCORE_MAX_TOTAL = SCORE_MAX_ACCESSIBILITY + SCORE_MAX_BASIC + SCORE_MAX_ADVANCED

export const RATE_LIMIT_PER_IP = 3
export const RATE_LIMIT_GLOBAL = 500

export const CRAWL_TIMEOUT_MS = 10_000
export const REQUEST_TIMEOUT_MS = 30_000

export const CATEGORY_LABELS: Record<string, string> = {
  accessibility: 'AI 爬蟲可及性',
  basic: '基本項目',
  advanced: '進階優化',
}

export const STATUS_LABELS: Record<string, string> = {
  pass: '通過',
  warn: '警告',
  fail: '未通過',
}

// ── AI answer check (/ai-answers) ─────────────────────
export const ANSWERS_RATE_LIMIT_PER_IP = 5
export const ANSWERS_RATE_LIMIT_GLOBAL = 200
export const ANSWERS_CACHE_TTL_SECONDS = 60 * 60 * 24 * 7
export const ANSWERS_UNSUPPORTED_TTL_SECONDS = 60 * 60
/** Starts per IP / overall per day, checked before any store is fetched. */
export const ANSWERS_START_RATE_LIMIT_PER_IP = 30
export const ANSWERS_START_RATE_LIMIT_GLOBAL = 3000
/** Asks per IP / overall per day. */
export const ANSWERS_ASK_RATE_LIMIT_PER_IP = 100
export const ANSWERS_ASK_RATE_LIMIT_GLOBAL = 3000
/** A failing question is asked at most this many times. */
export const ANSWERS_MAX_ATTEMPTS = 3
/** One request asks a question at a time; the lock outlives the 25 s ask. */
export const ANSWERS_ASK_LOCK_SECONDS = 30

// ── Gemini "Real AI answers" sample ───────────────────
/** Samples per IP / overall per day; protects the free grounding allowance. */
export const GEMINI_ANSWERS_RATE_LIMIT_PER_IP = 3
export const GEMINI_ANSWERS_RATE_LIMIT_GLOBAL = 100
/** Browser-side copy lifetime (asker's own history; server stores nothing). */
export const GEMINI_ANSWERS_CACHE_DAYS = 7
/** MCP tool calls per IP / overall per day. */
export const MCP_RATE_LIMIT_PER_IP = 20
export const MCP_RATE_LIMIT_GLOBAL = 500
