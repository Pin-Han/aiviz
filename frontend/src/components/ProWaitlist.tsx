import { useState, type FormEvent } from 'react'
import { useI18n } from '../i18n'

type Status = 'idle' | 'sending' | 'joined' | 'already' | 'error'

function track(event: 'pro_waitlist_click' | 'pro_waitlist_submit') {
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, {
      click_location: 'result_page',
      price_usd: 19,
    })
  }
}

/**
 * Pro waitlist card on the result page — a paid-intent experiment.
 * Pro is not live yet; the copy says so plainly and nothing is charged.
 * Emails go to POST /api/waitlist (Redis). GA4: pro_waitlist_click on
 * the join button, pro_waitlist_submit on a successful signup.
 */
export function ProWaitlist({ storeHost }: { storeHost: string }) {
  const { t, locale } = useI18n()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    track('pro_waitlist_click')
    if (status === 'sending' || status === 'joined' || status === 'already') return
    setStatus('sending')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'result_page', locale, storeHost }),
      })
      if (!res.ok) throw new Error(`waitlist ${res.status}`)
      const data = (await res.json()) as { alreadyJoined?: boolean }
      track('pro_waitlist_submit')
      setStatus(data.alreadyJoined ? 'already' : 'joined')
    } catch {
      setStatus('error')
    }
  }

  const done = status === 'joined' || status === 'already'

  return (
    <div className="glass-card p-6 text-center animate-fade-in-up">
      <h3 className="text-sm font-semibold text-text-primary mb-2">{t('proWaitlist.title')}</h3>
      <p className="text-sm text-text-muted mb-4 max-w-md mx-auto leading-relaxed">
        {t('proWaitlist.desc')}
      </p>
      {done ? (
        <p className="text-sm text-text-primary" role="status">
          {status === 'already' ? t('proWaitlist.already') : t('proWaitlist.joined')}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
          <label className="sr-only" htmlFor="pro-waitlist-email">
            {t('proWaitlist.emailLabel')}
          </label>
          <input
            id="pro-waitlist-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('proWaitlist.placeholder')}
            className="flex-1 px-4 py-2.5 rounded-xl text-sm bg-surface-2/50 border border-border text-text-primary placeholder:text-text-dim focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            data-cta="pro-waitlist"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-accent text-bg hover:bg-accent/90 active:scale-[0.97] transition-all disabled:opacity-60"
          >
            {status === 'sending' ? t('proWaitlist.sending') : t('proWaitlist.button')}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="text-xs text-fail mt-3" role="alert">
          {t('proWaitlist.error')}
        </p>
      )}
      <p className="text-xs text-text-dim mt-3">{t('proWaitlist.privacy')}</p>
    </div>
  )
}
