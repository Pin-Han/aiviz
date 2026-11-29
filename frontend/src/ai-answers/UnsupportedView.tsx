import type { Unsupported } from '@aiviz/shared/ai-answers.js'
import { useI18n } from '../i18n'

export function UnsupportedView({
  reason,
  onAgain,
  onVisibility,
}: {
  reason: Unsupported
  onAgain: () => void
  onVisibility: () => void
}) {
  const { t } = useI18n()

  return (
    <div
      className="glass-card p-8 max-w-md w-full mx-auto text-center animate-fade-in-up"
      style={{ borderColor: 'rgba(13, 115, 119, 0.2)', background: 'rgba(13, 115, 119, 0.03)' }}
    >
      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      </div>
      <p className="text-sm text-text-primary font-medium mb-2">{t('aiAnswers.unsupported.title')}</p>
      <p className="text-sm text-text-muted mb-6 leading-relaxed">{t(`aiAnswers.unsupported.${reason}`)}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onAgain}
          className="px-5 py-2.5 bg-accent text-bg rounded-xl text-xs font-semibold hover:bg-accent/90 active:scale-[0.97] transition-all"
        >
          {t('aiAnswers.again')}
        </button>
        {reason === 'not_shopify' && (
          <button
            onClick={onVisibility}
            className="px-5 py-2.5 border border-border rounded-xl text-xs text-text-muted hover:border-border-hover transition-all"
          >
            {t('aiAnswers.unsupported.toVisibility')}
          </button>
        )}
      </div>
    </div>
  )
}
