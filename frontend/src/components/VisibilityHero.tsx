import { useState } from 'react'
import type { AnalysisResponse, RuleStatus } from '@aiviz/shared/types.js'
import { visibilityOf, VISIBILITY_RULE_IDS } from '@aiviz/shared/visibility.js'
import { useI18n } from '../i18n'
import { DiscoveryPanel, samePage, uniqueProducts } from './DiscoveryPanel'

const VERDICT_COLOR = { visible: 'text-pass', partial: 'text-warn', blocked: 'text-fail' } as const

const STATUS_MARK: Record<RuleStatus, { icon: string; color: string }> = {
  pass: { icon: '✓', color: 'text-pass' },
  warn: { icon: '!', color: 'text-warn' },
  fail: { icon: '✕', color: 'text-fail' },
}

/** The analyzed product's name when discovery found it, otherwise the URL path. */
export function pageName(data: AnalysisResponse): string {
  const found = data.discovery?.products.find((p) => p.title && samePage(p.url, data.url))
  if (found?.title) return found.title
  try {
    const u = new URL(data.url)
    return u.pathname && u.pathname !== '/' ? u.pathname : u.hostname
  } catch {
    return data.url
  }
}

/** The report's headline card: can AI see this page's content? */
export function VisibilityHero({ data, onAnalyzeUrl }: { data: AnalysisResponse; onAnalyzeUrl: (url: string) => void }) {
  const { t } = useI18n()
  const [showPages, setShowPages] = useState(false)
  const v = visibilityOf(data.rules)
  const checks = (['crawlers', 'content'] as const)
    .map((key) => ({ key, rule: data.rules.find((r) => r.id === VISIBILITY_RULE_IDS[key]) }))
    .filter((c) => c.rule)

  const discovery = data.discovery
  const policiesFound = discovery ? discovery.policies.filter((p) => p.found).length : 0
  const productCount = discovery ? uniqueProducts(discovery.products, discovery.analyzedUrl).length : 0

  const hasPages = policiesFound > 0 || productCount > 0

  return (
    <div className="glass-card p-6 animate-fade-in-up">
      <p className="text-sm text-text-muted">{t('visibility.title')}</p>
      <p className={`text-2xl font-semibold mt-1 ${VERDICT_COLOR[v]}`}>{t(`visibility.verdict.${v}`)}</p>
      <p className="text-sm text-text-muted mt-1 leading-relaxed">{t(`visibility.sub.${v}`)}</p>

      {checks.length > 0 && (
        <ul className="mt-5 space-y-2">
          {checks.map(({ key, rule }) => {
            const mark = STATUS_MARK[rule!.status]
            return (
              <li key={key} className="flex items-start gap-3 text-sm">
                <span className={`w-4 flex-shrink-0 text-center font-bold ${mark.color}`}>{mark.icon}</span>
                <span className="flex-shrink-0 text-text-primary">{t(`visibility.${key}`)}</span>
                <span className="min-w-0 text-text-muted leading-relaxed">{rule!.message}</span>
              </li>
            )
          })}
        </ul>
      )}

      {discovery && (
        <div className="mt-5 pt-4 border-t border-border/50 text-sm text-text-muted">
          <p className="break-words">
            {t('visibility.analyzed', { page: pageName(data) })}
            {discovery.substituted && t('visibility.inputWasNotProduct')}
          </p>
          {hasPages && (
            <p className="mt-1">
              {discovery.policies.length > 0
                ? t('visibility.found', { policies: policiesFound, products: productCount })
                : t('visibility.foundProductsOnly', { products: productCount })}
              <button
                onClick={() => setShowPages(!showPages)}
                aria-expanded={showPages}
                className="ml-3 text-xs text-accent hover:text-accent/80 transition-colors"
              >
                {showPages ? t('visibility.hidePages') : t('visibility.showPages')}
              </button>
            </p>
          )}
          {hasPages && showPages && (
            <div className="mt-4">
              <DiscoveryPanel discovery={discovery} onAnalyze={onAnalyzeUrl} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
