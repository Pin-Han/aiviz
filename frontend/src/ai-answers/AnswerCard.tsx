import type { AnswerRow } from '@aiviz/shared/ai-answers.js'
import { ANSWERS_MAX_ATTEMPTS } from '@aiviz/shared/constants.js'
import { useI18n } from '../i18n'

/** Neutral tone on purpose: we flag, we never say the AI is wrong. */
const FLAG_STYLE = {
  borderColor: 'rgba(202, 138, 4, 0.35)',
  background: 'rgba(202, 138, 4, 0.06)',
  color: 'var(--color-warn)',
}

export function AnswerCard({ row, onRetry }: { row: AnswerRow; onRetry: () => void }) {
  const { t } = useI18n()

  return (
    <div className="glass-card p-5 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
        <p className="text-sm text-text-primary leading-relaxed">
          <span className="text-text-muted">{t('aiAnswers.card.asked')}{' '}</span>
          {row.question}
        </p>
        {row.flag && (
          <span className="self-start flex-shrink-0 text-xs px-2 py-1 rounded-md border" style={FLAG_STYLE}>
            {t(`aiAnswers.card.flag.${row.flag}`)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-surface-2 p-4">
          <p className="text-xs font-mono text-text-dim tracking-wider mb-2">{t('aiAnswers.card.answer')}</p>
          {row.state === 'pending' && (
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              {t('aiAnswers.card.pending')}
            </div>
          )}
          {row.state === 'error' && (
            <div className="text-sm text-text-muted">
              <p>{t('aiAnswers.card.error')}</p>
              {(row.attempts ?? 0) < ANSWERS_MAX_ATTEMPTS && (
                <button onClick={onRetry} className="mt-2 text-xs text-accent hover:text-accent/80 transition-colors">
                  {t('aiAnswers.card.retry')} {'↻'}
                </button>
              )}
            </div>
          )}
          {row.state === 'unavailable' && (
            <p className="text-sm text-text-muted mb-2">{t('aiAnswers.card.unavailable')}</p>
          )}
          {row.answer && (row.state === 'answered' || row.state === 'unavailable') && (
            <p className="text-sm text-text-primary leading-relaxed whitespace-pre-line break-words">{row.answer}</p>
          )}
        </div>

        <div className="rounded-xl border border-border p-4">
          <p className="text-xs font-mono text-text-dim tracking-wider mb-2">{t('aiAnswers.card.source')}</p>
          {row.source ? (
            <p className="text-sm text-text-muted leading-relaxed break-words">{row.source}</p>
          ) : (
            <p className="text-sm text-text-muted italic">
              {t(`aiAnswers.card.gap.${row.sourceGap ?? 'unreadable'}`)}
            </p>
          )}
          {row.sourceUrl && (
            <a
              href={row.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs text-accent hover:text-accent/80 transition-colors"
            >
              {t('aiAnswers.card.viewPolicy')} {'↗'}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
