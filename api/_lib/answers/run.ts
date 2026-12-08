/**
 * 移植自 shopify-seo-checkup app/services/answers/（commit 984e7ca），之後獨立維護。
 *
 * A run is started on the server (store read, policy excerpts prepared) and
 * the browser then asks each question as its own request, three at a time.
 * One request per question keeps every call inside the function time limit
 * and makes progress ("4 / 7") free.
 */
import { randomUUID } from 'node:crypto'
import {
  ANSWERS_ASK_RATE_LIMIT_GLOBAL,
  ANSWERS_ASK_RATE_LIMIT_PER_IP,
  ANSWERS_MAX_ATTEMPTS,
  ANSWERS_RATE_LIMIT_GLOBAL,
  ANSWERS_RATE_LIMIT_PER_IP,
  ANSWERS_START_RATE_LIMIT_GLOBAL,
  ANSWERS_START_RATE_LIMIT_PER_IP,
} from '../../../shared/constants.js'
import { checkRateLimit } from '../rate-limiter.js'
import { askBusiness, checkAskSupport } from './ask.js'
import { bestExcerpt, looksUnanswered, reportsContradiction } from './judge.js'
import { QUESTIONS, marketName, questionLanguage, questionText } from './questions.js'
import { readPolicies, readStorefront, type PolicyTexts } from './sources.js'
import {
  acquireAskLock,
  getCachedRunId,
  getRun,
  getUnsupported,
  releaseAskLock,
  saveRun,
  setUnsupported,
  storageAvailable,
  updateRow,
} from './store.js'
import { normalizeStoreUrl } from './url.js'
import type { AnswerRow, AnswerRun, AnswersRunView, QuestionLanguage, Unsupported } from './types.js'

/** New runs: each one spends store reads and seven asks. */
const RATE_LIMIT = { prefix: 'rate:answers', perIp: ANSWERS_RATE_LIMIT_PER_IP, global: ANSWERS_RATE_LIMIT_GLOBAL }
/** Every start, cache hits included, since each one fetches the store. */
const START_RATE_LIMIT = {
  prefix: 'rate:answers-start',
  perIp: ANSWERS_START_RATE_LIMIT_PER_IP,
  global: ANSWERS_START_RATE_LIMIT_GLOBAL,
}
const ASK_RATE_LIMIT = {
  prefix: 'rate:answers-ask',
  perIp: ANSWERS_ASK_RATE_LIMIT_PER_IP,
  global: ANSWERS_ASK_RATE_LIMIT_GLOBAL,
}

/** A hand-off to customer service is the correct answer here. */
const NO_UNANSWERED_CHECK = new Set(['contact'])

export function buildRows(lang: QuestionLanguage, market: string, policies: PolicyTexts): AnswerRow[] {
  return QUESTIONS.map((q) => {
    const policy = policies[q.policy]
    const row: AnswerRow = {
      questionId: q.id,
      question: questionText(q.id, lang, market),
      state: 'pending',
    }
    if (policy?.url) row.sourceUrl = policy.url
    if (!policy?.text) {
      row.sourceGap = 'unreadable'
    } else {
      const excerpt = bestExcerpt(policy.text, q.keywords)
      if (excerpt) row.source = excerpt
      else row.sourceGap = 'not_covered'
    }
    return row
  })
}

function toView(run: AnswerRun, cachedAt: string | null): AnswersRunView {
  return { runId: run.id, host: run.host, language: run.language, rows: run.rows, cachedAt }
}

export type StartOutcome =
  | { kind: 'invalid_url' }
  | { kind: 'rate_limited' }
  | { kind: 'storage_unavailable' }
  | { kind: 'unsupported'; reason: Unsupported }
  | { kind: 'ok'; view: AnswersRunView }

/** Unreachable is usually temporary, so only lasting reasons are remembered. */
async function rememberUnsupported(host: string, reason: Unsupported): Promise<StartOutcome> {
  if (reason !== 'unreachable') await setUnsupported(host, reason)
  return { kind: 'unsupported', reason }
}

export async function startRun(input: { url: string; uiLocale: string; ip: string }): Promise<StartOutcome> {
  const host = normalizeStoreUrl(input.url)
  if (!host) return { kind: 'invalid_url' }
  if (!(await storageAvailable())) return { kind: 'storage_unavailable' }

  const known = await getUnsupported(host)
  if (known) return { kind: 'unsupported', reason: known }

  const startLimit = await checkRateLimit(input.ip, START_RATE_LIMIT)
  if (!startLimit.allowed) return { kind: 'rate_limited' }

  const read = await readStorefront(host)
  if (!read.ok) return rememberUnsupported(host, read.unsupported)
  const storefront = read.storefront

  const lang = questionLanguage(storefront.locale ?? input.uiLocale)

  const cachedId = await getCachedRunId(storefront.host, lang)
  if (cachedId) {
    const cached = await getRun(cachedId)
    if (cached) return { kind: 'ok', view: toView(cached, cached.startedAt) }
  }

  const limit = await checkRateLimit(input.ip, RATE_LIMIT)
  if (!limit.allowed) return { kind: 'rate_limited' }

  const unsupported = await checkAskSupport(storefront.host)
  if (unsupported) return rememberUnsupported(host, unsupported)

  const policies = await readPolicies(storefront.host, QUESTIONS.map((q) => q.policy))
  const market = marketName(storefront.country, lang)

  const run: AnswerRun = {
    version: 1,
    id: randomUUID(),
    host: storefront.host,
    language: lang,
    startedAt: new Date().toISOString(),
    context: {
      address_country: storefront.country,
      language: storefront.locale,
      currency: storefront.currency,
    },
    rows: buildRows(lang, market, policies),
  }
  await saveRun(run)
  return { kind: 'ok', view: toView(run, null) }
}

export async function askOne(runId: string, questionId: string, ip: string): Promise<AnswerRow | null | 'rate_limited'> {
  const run = await getRun(runId)
  const row = run?.rows.find((r) => r.questionId === questionId)
  if (!run || !row) return null
  if (row.state === 'answered' || row.state === 'unavailable') return row
  if (row.state === 'error' && (row.attempts ?? 0) >= ANSWERS_MAX_ATTEMPTS) return row

  const limit = await checkRateLimit(ip, ASK_RATE_LIMIT)
  if (!limit.allowed) return 'rate_limited'

  // Another request is already asking this question; it will store the result.
  if (!(await acquireAskLock(runId, questionId))) return row
  try {
    const result = await askBusiness(run.host, row.question, run.context)
    const attempts = (row.attempts ?? 0) + 1

    let next: AnswerRow
    if (!result.ok) {
      next = { ...row, state: 'error', error: result.error, attempts }
    } else {
      let flag: AnswerRow['flag']
      if (reportsContradiction(result.answer)) {
        flag = 'contradiction'
      } else if (!NO_UNANSWERED_CHECK.has(questionId) && (result.unavailable || looksUnanswered(result.answer))) {
        flag = 'maybe_unanswered'
      }
      next = {
        ...row,
        state: result.unavailable ? 'unavailable' : 'answered',
        answer: result.answer,
        flag,
        error: undefined,
        attempts,
      }
    }
    await updateRow(runId, next)
    return next
  } finally {
    await releaseAskLock(runId, questionId)
  }
}
