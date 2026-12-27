import { useState } from 'react'
import type { AnalysisResponse } from '@aiviz/shared/types.js'
import { SCORE_MAX_TOTAL } from '@aiviz/shared/constants.js'
import { useI18n } from '../i18n'
import { NarrativeReport } from './NarrativeReport'
import { AiSuggestions } from './AiSuggestions'
import { SearchSimulation } from './SearchSimulation'
import { ShareButton, CopySummaryButton } from './ShareButton'
import { VisibilityHero, pageName } from './VisibilityHero'
import { AiAnswersSection } from '../ai-answers/AiAnswersSection'
import { GeminiAnswersSection } from './GeminiAnswersSection'
import { AuditOffer } from './AuditOffer'
import { ProWaitlist } from './ProWaitlist'
import { shopifyInstallUrl, trackShopifyClick } from '../utils/shopify'

interface ReportProps {
  data: AnalysisResponse
  onReset: () => void
  /** Opened from a shared link (/r/:id or ?r=): AI answers wait for a click. */
  shared: boolean
  onAnalyzeUrl: (url: string) => void
}

export function Report({ data, onReset, shared, onAnalyzeUrl }: ReportProps) {
  const { t, locale } = useI18n()
  const host = new URL(data.url).hostname
  const isShopify = data.platform === 'shopify'
  const [showDetails, setShowDetails] = useState(false)

  const jsRule = data.rules.find((r) => r.id === 'js-rendering')
  const isDynamicRender = jsRule && jsRule.status === 'fail'

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between animate-fade-in-up">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-text-primary truncate">{host}</h1>
            <p className="text-sm text-text-muted truncate max-w-lg mt-0.5">
              {pageName(data)} &middot; {new Date(data.analyzedAt).toLocaleString(locale)}
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 flex-shrink-0 ml-4">
            <CopySummaryButton data={data} />
            <ShareButton data={data} />
            <button
              onClick={onReset}
              className="
                flex items-center gap-2 px-4 py-2.5
                bg-accent text-bg rounded-xl text-xs font-semibold
                hover:bg-accent/90 active:scale-[0.97]
                transition-all duration-200
              "
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="23 4 23 10 17 10"/>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
              </svg>
              {t('report.rescan')}
            </button>
          </div>
        </div>

        {/* Can AI see your content? */}
        <VisibilityHero data={data} onAnalyzeUrl={onAnalyzeUrl} />

        {/* Page type warning */}
        {data.pageTypeMessage && (
          <PageTypeWarning message={data.pageTypeMessage} pageType={data.pageType} url={data.url} />
        )}

        {/* Dynamic rendering warning */}
        {isDynamicRender && !data.pageTypeMessage && (
          <DynamicRenderWarning url={data.url} />
        )}

        {/* AI shopping assistant answers (Shopify stores) */}
        {isShopify && <AiAnswersSection key={host} host={host} autoStart={!shared} />}

        {/* Real AI answers: Gemini API sample (any store) */}
        <GeminiAnswersSection key={`gemini-${host}`} host={host} />

        {/* What to fix so AI understands the page */}
        <AiSuggestions rules={data.rules} aiReadability={data.aiReadability} />

        {/* AI Search Simulation */}
        <SearchSimulation data={data.searchSimulation} />

        {/* Detailed checks, collapsed */}
        <div className="glass-card p-5 animate-fade-in-up">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">{t('details.title')}</h2>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-xs font-mono text-text-muted">
                {t('details.total', { score: data.score.total, max: SCORE_MAX_TOTAL })}
              </span>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-xs text-accent hover:text-accent/80 transition-colors"
              >
                {showDetails ? t('details.hide') : t('details.show')}
              </button>
            </div>
          </div>
          {showDetails && (
            <div className="mt-4">
              <NarrativeReport data={data} />
            </div>
          )}
        </div>

        {/* Install CTA: copy splits on issue count */}
        <InstallCta issueCount={data.rules.filter((r) => r.status !== 'pass').length} />

        {/* Manual audit intent probe: primary paid-intent card, reserve only */}
        <AuditOffer storeHost={host} />

        {/* Pro waitlist: secondary paid-intent experiment, Pro not live yet */}
        <ProWaitlist storeHost={host} />

        {/* Footer */}
        <div className="text-center pt-4 pb-8">
          <p className="text-xs font-mono text-text-dim tracking-[0.15em]">
            CRAWL {data.meta.crawlTimeMs}ms &middot; AI {data.meta.aiCallTimeMs}ms &middot; SEO Checkup
          </p>
        </div>
      </div>
    </div>
  )
}

function PageTypeWarning({ message, pageType, url }: { message: string; pageType: string; url: string }) {
  const { t } = useI18n()
  let domain = ''
  try { domain = new URL(url).hostname } catch { /* */ }

  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ borderColor: 'rgba(251, 191, 36, 0.2)' }}>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 rounded-lg bg-warn/10 flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-warn)" strokeWidth="2.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <div>
          <p className="text-sm text-text-muted leading-relaxed">{message}</p>
          {pageType === 'homepage' && domain && (
            <div className="mt-3 p-3 rounded-lg bg-surface-2/50">
              <p className="text-xs text-text-muted mb-1.5">{t('pageType.tryProduct')}</p>
              <p className="text-xs text-text-muted">
                {t('pageType.example', { domain })}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function DynamicRenderWarning({ url }: { url: string }) {
  const { t } = useI18n()
  let domain = ''
  try { domain = new URL(url).hostname } catch { /* */ }
  const isMarketplace = ['shopee', 'momo', 'pchome', 'ruten'].some((p) => domain.includes(p))

  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ borderColor: 'rgba(248, 113, 113, 0.15)' }}>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 rounded-lg bg-fail/10 flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-fail)" strokeWidth="2.5">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        </div>
        <div>
          <p className="text-sm text-fail font-medium mb-1">{t('dynamic.title')}</p>
          <p className="text-sm text-text-muted leading-relaxed">
            {t('dynamic.desc')}
          </p>
          {isMarketplace ? (
            <div className="mt-3 p-3 rounded-lg bg-surface-2/50 space-y-2">
              <p className="text-xs text-text-muted">{t('dynamic.marketplace')}</p>
              <p className="text-xs text-accent/60">
                {t('dynamic.comingSoon')}
              </p>
            </div>
          ) : (
            <div className="mt-3 p-3 rounded-lg bg-surface-2/50 space-y-1.5">
              <p className="text-xs text-text-muted mb-1">{t('dynamic.recommended')}</p>
              <p className="text-xs text-text-muted">{t('dynamic.fix1')}</p>
              <p className="text-xs text-text-muted">{t('dynamic.fix2')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function InstallCta({ issueCount }: { issueCount: number }) {
  const { t } = useI18n()
  const hasIssues = issueCount > 0

  return (
    <div className="glass-card p-6 text-center animate-fade-in-up" style={{ borderColor: 'rgba(150, 191, 72, 0.35)' }}>
      <h3 className="text-sm font-semibold text-text-primary mb-2">
        {hasIssues ? t('cta.install.title.issues', { count: issueCount }) : t('cta.install.title.clean')}
      </h3>
      <p className="text-sm text-text-muted mb-4 max-w-md mx-auto leading-relaxed">
        {hasIssues ? t('cta.install.desc.issues') : t('cta.install.desc.clean')}
      </p>
      <a
        href={shopifyInstallUrl('result_cta')}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="install"
        onClick={trackShopifyClick('result_cta')}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white hover:opacity-90 active:scale-[0.97] transition-all"
        style={{ background: '#96bf48' }}
      >
        {t('cta.install.button')}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
      <p className="text-xs text-text-dim mt-3">
        <a
          href="mailto:patrick04184@gmail.com?subject=SEO%20Checkup%20-%20SEO/AEO/GEO%20Consultation"
          className="hover:text-text-muted transition-colors"
        >
          {t('cta.consulting')}
        </a>
      </p>
      <p className="text-xs text-text-dim mt-2">{t('footer.dev')}</p>
    </div>
  )
}
