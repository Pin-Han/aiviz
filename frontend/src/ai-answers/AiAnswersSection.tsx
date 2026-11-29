import { useEffect, useRef } from 'react'
import type { AnswersRunView } from '@aiviz/shared/ai-answers.js'
import { useI18n } from '../i18n'
import { SHOPIFY_APP_URL, trackShopifyClick } from '../utils/shopify'
import { useAiAnswers } from './useAiAnswers'
import { AnswerCard } from './AnswerCard'

/**
 * "What the AI shopping assistant tells your shoppers", inside the report.
 * A fresh analysis starts the check on its own; a shared report waits for a
 * click, because answers are only shown to whoever runs the check.
 */
export function AiAnswersSection({ host, autoStart }: { host: string; autoStart: boolean }) {
  const { t, locale } = useI18n()
  const { state, start, retry } = useAiAnswers(locale)
  const started = useRef(false)
  const reportedRun = useRef<string | null>(null)
  const reportedUnsupported = useRef(false)

  const begin = () => {
    started.current = true
    void start(host)
  }

  useEffect(() => {
    if (autoStart && !started.current) begin()
    // Start once per mounted section; `start` changes identity with locale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart, host])

  // GA4: one event per run / per unsupported result; no store domain is sent.
  useEffect(() => {
    if (typeof window.gtag !== 'function') return
    if (state.status === 'done' && reportedRun.current !== state.run.runId) {
      reportedRun.current = state.run.runId
      window.gtag('event', 'ai_answers_complete', {
        question_count: state.run.rows.length,
        maybe_unanswered_count: state.run.rows.filter((r) => r.flag === 'maybe_unanswered').length,
        cached: state.run.cachedAt !== null,
      })
    }
    if (state.status === 'unsupported' && !reportedUnsupported.current) {
      reportedUnsupported.current = true
      window.gtag('event', 'ai_answers_unsupported', { reason: state.reason })
    }
  }, [state])

  return (
    <section className="space-y-5">
      <div className="glass-card p-6 animate-fade-in-up">
        <h2 className="text-base font-semibold text-text-primary mb-1">{t('aiAnswers.section.title')}</h2>
        <p className="text-sm text-text-muted leading-relaxed">{t('aiAnswers.section.desc')}</p>

        {state.status === 'idle' && !autoStart && (
          <div className="mt-4">
            <p className="text-sm text-text-muted mb-3">{t('aiAnswers.section.sharedNote')}</p>
            <button
              onClick={begin}
              className="px-5 py-2.5 bg-accent text-bg rounded-xl text-xs font-semibold hover:bg-accent/90 active:scale-[0.97] transition-all"
            >
              {t('aiAnswers.section.sharedButton')}
            </button>
          </div>
        )}

        {(state.status === 'starting' || (state.status === 'idle' && autoStart)) && (
          <div className="flex items-center gap-2 mt-4 text-sm text-text-muted">
            <span className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin" />
            {t('aiAnswers.starting')}
          </div>
        )}

        {state.status === 'unsupported' && (
          <p className="mt-4 text-sm text-text-muted">{t(`aiAnswers.unsupported.${state.reason}`)}</p>
        )}

        {state.status === 'error' && (
          <div className="mt-4 text-sm text-text-muted">
            <p>
              {state.code === 'rate_limited'
                ? t('aiAnswers.error.rate_limited')
                : state.code === 'storage_unavailable'
                  ? t('aiAnswers.error.storage_unavailable')
                  : state.code === 'invalid_url'
                    ? t('aiAnswers.error.invalid_url')
                    : t('aiAnswers.error.generic')}
            </p>
            {state.code !== 'rate_limited' && state.code !== 'storage_unavailable' && (
              <button onClick={begin} className="mt-2 text-xs text-accent hover:text-accent/80 transition-colors">
                {t('aiAnswers.card.retry')} {'↻'}
              </button>
            )}
          </div>
        )}
      </div>

      {(state.status === 'asking' || state.status === 'done') && (
        <>
          <Summary run={state.run} asking={state.status === 'asking'} />
          <InstallCta location="ai_answers_summary" />
          {state.run.rows.map((row) => (
            <AnswerCard key={row.questionId} row={row} onRetry={() => retry(row.questionId)} />
          ))}
          <InstallCta location="ai_answers_bottom" />
        </>
      )}
    </section>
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
