import { useEffect, useRef, useState } from 'react'
import type { AnswersRunView } from '@aiviz/shared/ai-answers.js'
import { useI18n } from '../i18n'
import { UrlInput } from '../components/UrlInput'
import { SHOPIFY_APP_URL, trackShopifyClick } from '../utils/shopify'
import { useAiAnswers } from './useAiAnswers'
import { AnswerCard } from './AnswerCard'
import { UnsupportedView } from './UnsupportedView'
import { AI_ANSWERS_PREFILL_KEY } from './prefill'

function initialUrl(): string {
  try {
    return sessionStorage.getItem(AI_ANSWERS_PREFILL_KEY) ?? ''
  } catch {
    return ''
  }
}

function clearInitialUrl(): void {
  try {
    sessionStorage.removeItem(AI_ANSWERS_PREFILL_KEY)
  } catch {
    // Storage blocked: nothing was stored either.
  }
}

export function AiAnswersPage({ onHome }: { onHome: () => void }) {
  const { t, locale } = useI18n()
  const { state, start, retry, reset } = useAiAnswers(locale)
  const reported = useRef<string | null>(null)
  // Read once, then forget it so a reload or a later visit starts empty.
  // Removed in an effect, not the initializer, which StrictMode may run twice.
  const [prefill] = useState(initialUrl)
  useEffect(clearInitialUrl, [])

  // GA4: one completion event per run; no store domain is sent.
  useEffect(() => {
    if (typeof window.gtag !== 'function') return
    if (state.status === 'done' && reported.current !== state.run.runId) {
      reported.current = state.run.runId
      window.gtag('event', 'ai_answers_complete', {
        question_count: state.run.rows.length,
        maybe_unanswered_count: state.run.rows.filter((r) => r.flag === 'maybe_unanswered').length,
        cached: state.run.cachedAt !== null,
      })
    }
    if (state.status === 'unsupported') {
      window.gtag('event', 'ai_answers_unsupported', { reason: state.reason })
    }
  }, [state])

  const again = () => {
    window.history.replaceState({}, '', '/ai-answers')
    reset()
  }

  return (
    <div className="min-h-screen px-4 py-16 relative">
      <div className="max-w-4xl mx-auto">
        <button onClick={onHome} className="text-xs text-accent hover:text-accent/80 transition-colors mb-8">
          {t('aiAnswers.back')}
        </button>

        {(state.status === 'idle' || state.status === 'starting' || state.status === 'error') && (
          <div className="flex flex-col items-center text-center pt-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3 tracking-tight leading-tight">
              {t('aiAnswers.title')}
            </h1>
            <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed whitespace-pre-line mb-10">
              {t('aiAnswers.subtitle')}
            </p>
            <div className="w-full max-w-2xl">
              <UrlInput
                onSubmit={(url) => void start(url)}
                disabled={state.status === 'starting'}
                placeholder={t('aiAnswers.input.placeholder')}
                hint={t('aiAnswers.input.hint')}
                submitLabel={t('aiAnswers.input.submit')}
                initialValue={prefill}
                inputType="text"
              />
            </div>
            {state.status === 'starting' && (
              <div className="flex items-center gap-2 mt-8 text-sm text-text-muted">
                <span className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin" />
                {t('aiAnswers.starting')}
              </div>
            )}
            {state.status === 'error' && (
              <p className="mt-6 text-sm text-text-muted">
                {state.code === 'invalid_url'
                  ? t('aiAnswers.error.invalid_url')
                  : state.code === 'rate_limited'
                    ? t('aiAnswers.error.rate_limited')
                    : t('aiAnswers.error.generic')}
              </p>
            )}
          </div>
        )}

        {state.status === 'unsupported' && (
          <div className="pt-8">
            <UnsupportedView reason={state.reason} onAgain={again} onVisibility={onHome} />
          </div>
        )}

        {(state.status === 'asking' || state.status === 'done') && (
          <div className="space-y-5">
            <Summary run={state.run} asking={state.status === 'asking'} />
            <InstallCta location="ai_answers_summary" />
            {state.run.rows.map((row) => (
              <AnswerCard key={row.questionId} row={row} onRetry={() => retry(row.questionId)} />
            ))}
            <InstallCta location="ai_answers_bottom" />
            <div className="text-center pt-2">
              <button onClick={again} className="text-xs text-accent hover:text-accent/80 transition-colors">
                {t('aiAnswers.again')} {'→'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Summary({ run, asking }: { run: AnswersRunView; asking: boolean }) {
  const { t } = useI18n()
  const total = run.rows.length
  const done = run.rows.filter((r) => r.state !== 'pending').length
  const unanswered = run.rows.filter((r) => r.flag === 'maybe_unanswered').length
  const days = run.cachedAt ? Math.floor((Date.now() - Date.parse(run.cachedAt)) / 86_400_000) : null

  return (
    <div className="glass-card p-6 animate-fade-in-up">
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-text-dim mb-4">
        <span>{t('aiAnswers.summary.store')}: <span className="text-text-primary">{run.host}</span></span>
        <span>{t('aiAnswers.summary.language')}: <span className="text-text-primary">{t(`aiAnswers.language.${run.language}`)}</span></span>
        {days !== null && (
          <span>{days === 0 ? t('aiAnswers.summary.cachedToday') : t('aiAnswers.summary.cached', { days })}</span>
        )}
      </div>

      {asking ? (
        <div>
          <p className="text-sm text-text-primary mb-3">{t('aiAnswers.progress', { done, total })}</p>
          <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
            <div className="h-full bg-accent transition-all duration-500" style={{ width: `${(done / total) * 100}%` }} />
          </div>
        </div>
      ) : (
        <p className="text-base font-semibold text-text-primary">
          {unanswered > 0
            ? t('aiAnswers.summary.unanswered', { count: unanswered, total })
            : t('aiAnswers.summary.allAnswered', { total })}
        </p>
      )}
      <p className="text-sm text-text-muted mt-3 leading-relaxed">{t('aiAnswers.summary.judgeYourself')}</p>
    </div>
  )
}

function InstallCta({ location }: { location: string }) {
  const { t } = useI18n()

  return (
    <div className="glass-card p-5 text-center animate-fade-in-up" style={{ borderColor: 'rgba(150, 191, 72, 0.35)' }}>
      <p className="text-sm font-semibold text-text-primary mb-1">{t('aiAnswers.cta.title')}</p>
      <p className="text-sm text-text-muted mb-4 max-w-md mx-auto leading-relaxed">{t('aiAnswers.cta.desc')}</p>
      <a
        href={SHOPIFY_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackShopifyClick(location)}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white hover:opacity-90 active:scale-[0.97] transition-all"
        style={{ background: '#96bf48' }}
      >
        {t('aiAnswers.cta.button')}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  )
}
