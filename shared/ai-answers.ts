/**
 * Public shapes of the AI answer check (/ai-answers), shared by api/ and
 * frontend/. The engine's internal types live in api/_lib/answers/types.ts.
 */

export type QuestionLanguage = 'en' | 'zh-TW'

/** Why a store cannot be checked at all — shown as information, never as a failure. */
export type Unsupported = 'password_protected' | 'no_ask' | 'unreachable' | 'not_shopify'

/** What we can tell about an answer on our own. The user judges the rest. */
export type AutoFlag = 'maybe_unanswered' | 'contradiction'

/** Why a row has no policy excerpt. */
export type SourceGap = 'unreadable' | 'not_covered'

export type RowState = 'pending' | 'answered' | 'unavailable' | 'error'

export interface AnswerRow {
  questionId: string
  /** The buyer's question, in the store's language. */
  question: string
  state: RowState
  answer?: string
  /** The store's own words to compare against. */
  source?: string
  sourceGap?: SourceGap
  sourceUrl?: string
  flag?: AutoFlag
  error?: string
  /** How many times ask_business was called for this row. */
  attempts?: number
}

export interface AnswersRunView {
  runId: string
  host: string
  language: QuestionLanguage
  rows: AnswerRow[]
  /** ISO time the cached run started; null when the run is new. */
  cachedAt: string | null
}

export type AnswersStartResponse = AnswersRunView | { unsupported: Unsupported }

export type AnswersErrorCode =
  | 'invalid_url'
  | 'rate_limited'
  | 'not_found'
  | 'bad_request'
  | 'method_not_allowed'
  | 'server_error'
  | 'storage_unavailable'

export interface AnswersError {
  error: AnswersErrorCode
}
