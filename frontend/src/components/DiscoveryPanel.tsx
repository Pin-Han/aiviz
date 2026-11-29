import type { Discovery } from '@aiviz/shared/types.js'
import { useI18n } from '../i18n'

/** https + host + path without trailing slash, so equal pages compare equal; a bad URL matches nothing. */
function samePage(a: string, b: string): boolean {
  try {
    const norm = (u: string) => {
      const url = new URL(u)
      return `https://${url.hostname}${url.pathname.replace(/\/$/, '')}`
    }
    return norm(a) === norm(b)
  } catch {
    return false
  }
}

/** "Pages we found": the substitution note, store policies and likely product pages. */
export function DiscoveryPanel({
  discovery,
  onAnalyze,
}: {
  discovery: Discovery
  onAnalyze: (url: string) => void
}) {
  const { t } = useI18n()
  const { policies, products } = discovery
  if (!discovery.substituted && policies.length === 0 && products.length === 0) return null

  return (
    <div className="glass-card p-5 animate-fade-in-up">
      <h2 className="text-sm font-semibold text-text-primary mb-3">{t('discovery.title')}</h2>

      {discovery.substituted && (
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          {t('discovery.substituted')}{' '}
          <span className="text-text-primary break-all">{discovery.analyzedUrl}</span>
        </p>
      )}

      {policies.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-mono text-text-dim tracking-wider mb-2">{t('discovery.policies')}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {policies.map((p) => (
              <li key={p.kind} className="flex items-center gap-2 text-sm">
                <span className={p.found ? 'text-pass' : 'text-text-dim'}>{p.found ? '✓' : '—'}</span>
                {p.found ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-accent transition-colors">
                    {t(`discovery.policy.${p.kind}`)}
                  </a>
                ) : (
                  <span className="text-text-muted">{t(`discovery.policy.${p.kind}`)}</span>
                )}
                <span className="text-xs text-text-dim">{p.found ? t('discovery.found') : t('discovery.missing')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <p className="text-xs font-mono text-text-dim tracking-wider mb-2">{t('discovery.products')}</p>
        {products.length === 0 ? (
          <p className="text-sm text-text-muted">{t('discovery.noProducts')}</p>
        ) : (
          <ul className="space-y-2">
            {products.map((p) => {
              const current = samePage(p.url, discovery.analyzedUrl)
              return (
                <li key={p.url} className="flex items-center justify-between gap-3 text-sm">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 truncate text-text-primary hover:text-accent transition-colors"
                  >
                    {p.title || new URL(p.url).pathname}
                  </a>
                  {current ? (
                    <span className="flex-shrink-0 text-xs text-text-dim">{t('discovery.current')}</span>
                  ) : (
                    <button
                      onClick={() => onAnalyze(p.url)}
                      className="flex-shrink-0 text-xs text-accent hover:text-accent/80 transition-colors"
                    >
                      {t('discovery.analyzeThis')} {'→'}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
