/** Public shapes of the Gemini "Real AI answers" sample, shared by api/ and frontend/. */

export interface GeminiAnswerRow {
  questionId: string
  question: string
  answer: string
}

export interface GeminiSource {
  uri: string
  title: string
}

export interface GeminiAnswersResponse {
  host: string
  model: string
  /** ISO time the sample was taken. */
  sampledAt: string
  rows: GeminiAnswerRow[]
  sources: GeminiSource[]
  /** Google Search Suggestions HTML, displayed unmodified per Gemini terms. */
  searchSuggestionsHtml: string | null
  searchQueries: string[]
}

export type GeminiAnswersErrorCode =
  | 'invalid_url'
  | 'rate_limited'
  | 'not_configured'
  | 'upstream_error'
  | 'method_not_allowed'

export interface GeminiAnswersError {
  error: GeminiAnswersErrorCode
}
