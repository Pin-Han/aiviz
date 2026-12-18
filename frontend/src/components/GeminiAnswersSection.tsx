import { useEffect, useState } from 'react'
import type { GeminiAnswersResponse } from '@aiviz/shared/gemini-answers.js'
import { GEMINI_ANSWERS_CACHE_DAYS } from '@aiviz/shared/constants.js'
import { useI18n } from '../i18n'

const API_BASE = import.meta.env.VITE_API_URL ?? ''

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'done'; data: GeminiAnswersResponse; cached: boolean }
  | { status: 'error'; code: string }

/**
 * "Real AI answers": one Gemini (Google Search grounded) API sample of what
 * a buyer-facing AI says about this store. Honest labelling: API sample,
 * model + date shown, not the consumer Gemini app and not a guarantee.
 * The 7-day cache is in this browser only (the asker's own history);
 * grounded results are never stored or re-served by our server.
 */
export function GeminiAnswersSection({ host }: { host: string }) {
  const { t, locale } = useI18n()
  const [state, setState] = useState<State>({ status: 'idle' })
  const cacheKey = `gemini-answers:v1:${host}:${locale}`

  useEffect(() => {
    try {
      const raw = localStorage.getItem(cacheKey)
      if (!raw) return
      const saved = JSON.parse(raw) as { savedAt: number; data: GeminiAnswersResponse }
      if (Date.now() - saved.savedAt < GEMINI_ANSWERS_CACHE_DAYS * 86_400_000) {
        setState({ status: 'done', data: saved.data, cached: true })
      } else {
        localStorage.removeItem(cacheKey)
      }
    } catch { /* cache is best-effort */ }
  }, [cacheKey])

  const ask = async () => {
    setState({ status: 'loading' })
    try {
      const res = await fetch(`${API_BASE}/api/gemini-answers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: host, locale }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setState({ status: 'error', code: body.error ?? 'generic' })
        return
      }
      const data = body as GeminiAnswersResponse
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), data }))
      } catch { /* cache is best-effort */ }
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'gemini_answers_complete', {
          question_count: data.rows.length,
          source_count: data.sources.length,
        })
      }
      setState({ status: 'done', data, cached: false })
    } catch {
      setState({ status: 'error', code: 'generic' })
    }
  }

  return (
    <section className="glass-card p-6 animate-fade-in-up">
      <h2 className="text-base font-semibold text-text-primary mb-1">{t('geminiAnswers.title')}</h2>
      <p className="text-sm text-text-muted leading-relaxed">{t('geminiAnswers.desc')}</p>

      {state.status === 'idle' && (
        <button
          onClick={ask}
          className="mt-4 px-5 py-2.5 bg-accent text-bg rounded-xl text-xs font-semibold hover:bg-accent/90 active:scale-[0.97] transition-all"
        >
          {t('geminiAnswers.button')}
        </button>
      )}

      {state.status === 'loading' && (
        <div className="flex items-center gap-2 mt-4 text-sm text-text-muted">
          <span className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          {t('geminiAnswers.loading')}
        </div>
      )}

      {state.status === 'error' && (
        <div className="mt-4 text-sm text-text-muted">
          <p>{state.code === 'rate_limited' ? t('geminiAnswers.error.rate_limited') : t('geminiAnswers.error.generic')}</p>
          {state.code !== 'rate_limited' && (
            <button onClick={ask} className="mt-2 text-xs text-accent hover:text-accent/80 transition-colors">
              {t('aiAnswers.card.retry')} {'↻'}
            </button>
          )}
        </div>
      )}

      {state.status === 'done' && (
        <div className="mt-4 space-y-4">
          <p className="text-xs text-text-dim">
            {t('geminiAnswers.sampleNote', {
              model: state.data.model,
              date: new Date(state.data.sampledAt).toLocaleDateString(locale),
            })}
            {state.cached && <> · {t('geminiAnswers.cachedNote', { days: GEMINI_ANSWERS_CACHE_DAYS })}</>}
          </p>
          {state.data.rows.map((row) => (
            <div key={row.questionId} className="p-4 rounded-xl bg-surface-2/50">
              <p className="text-xs text-text-dim mb-1">{t('aiAnswers.card.asked')}</p>
              <p className="text-sm font-medium text-text-primary mb-2">{row.question}</p>
              <p className="text-sm text-text-muted leading-relaxed whitespace-pre-wrap">{row.answer}</p>
            </div>
          ))}
          {state.data.sources.length > 0 && (
            <div>
              <p className="text-xs text-text-dim mb-1.5">{t('geminiAnswers.sources')}</p>
              <ul className="space-y-1">
                {state.data.sources.map((s) => (
                  <li key={s.uri}>
                    <a
                      href={s.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-accent hover:text-accent/80 break-all"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Search Suggestions must be displayed unmodified (Gemini terms). */}
          {state.data.searchSuggestionsHtml && (
            <div dangerouslySetInnerHTML={{ __html: state.data.searchSuggestionsHtml }} />
          )}
        </div>
      )}
    </section>
  )
}
