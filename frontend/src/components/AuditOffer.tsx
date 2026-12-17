import { useI18n } from '../i18n'

function track() {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'audit_intent_click', {
      click_location: 'result_page',
      price_usd: 29,
    })
  }
}

/**
 * Manual audit intent probe (2026-12-17) — primary paid-intent card on the
 * result page, Pro waitlist stays secondary below it.
 *
 * Reserve-a-spot only: no payment is taken now. The button opens the
 * visitor's own email app prefilled with AUDIT + the scanned store host;
 * the copy says plainly that reserving is free and details are confirmed
 * by email first. GA4: audit_intent_click (no email in params).
 */
export function AuditOffer({ storeHost }: { storeHost: string }) {
  const { t } = useI18n()
  const subject = t('audit.emailSubject').replace('{host}', storeHost)
  const body = t('audit.emailBody').replace('{host}', storeHost)
  const href = `mailto:patricklin@muse.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  return (
    <div className="glass-card p-6 text-center animate-fade-in-up">
      <h3 className="text-base font-semibold text-text-primary mb-2">{t('audit.title')}</h3>
      <p className="text-sm text-text-muted mb-4 max-w-md mx-auto leading-relaxed">
        {t('audit.desc')}
      </p>
      <a
        href={href}
        onClick={track}
        data-cta="audit-intent"
        className="inline-block px-6 py-3 rounded-xl text-sm font-semibold bg-accent text-bg hover:bg-accent/90 active:scale-[0.97] transition-all"
      >
        {t('audit.button')}
      </a>
      <p className="text-xs text-text-dim mt-3">{t('audit.note')}</p>
    </div>
  )
}
