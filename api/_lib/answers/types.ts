/**
 * 移植自 shopify-seo-checkup app/services/answers/（commit 984e7ca），之後獨立維護。
 *
 * Engine-internal types. The public shapes are in shared/ai-answers.ts.
 */
import type { AnswerRow, QuestionLanguage } from '../../../shared/ai-answers.js'

export type * from '../../../shared/ai-answers.js'

export type PolicyKind = 'shipping' | 'refund' | 'terms' | 'contact'

/** What the storefront's own homepage tells us. */
export interface Storefront {
  /** Final host after redirects; every later request goes here. */
  host: string
  locale?: string
  country?: string
  currency?: string
}

export interface AnswerRun {
  version: 1
  id: string
  host: string
  language: QuestionLanguage
  startedAt: string
  /** Sent as ask_business context. */
  context: { address_country?: string; language?: string; currency?: string }
  rows: AnswerRow[]
}
