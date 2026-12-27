import { useState } from 'react'
import type { AnalysisResponse } from '@aiviz/shared/types.js'
import { SCORE_MAX_TOTAL } from '@aiviz/shared/constants.js'
import { useI18n } from '../i18n'

interface ShareButtonProps {
  data: AnalysisResponse
}

const API_BASE = import.meta.env.VITE_API_URL ?? ''

export function ShareButton({ data }: ShareButtonProps) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleShare = async () => {
    if (saving) return
    setSaving(true)

    try {
      // Try saving to backend for a short URL
      const res = await fetch(`${API_BASE}/api/reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: data }),
      })

      if (res.ok) {
        const { id } = await res.json()
        const shareUrl = `${window.location.origin}/r/${id}`
        await navigator.clipboard.writeText(shareUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
        return
      }
    } catch {
      // Fall through to fallback
    } finally {
      setSaving(false)
    }

    // Fallback: copy current URL
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch {
      window.prompt(t('share.prompt'), window.location.href)
    }
  }

  return (
    <button
      onClick={handleShare}
      disabled={saving}
      className="
        flex items-center gap-2 px-4 py-2.5
        border border-border text-text-muted rounded-xl text-xs
        hover:border-border-hover hover:text-text-primary
        disabled:opacity-50
        active:scale-[0.97] transition-all duration-200
      "
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
        <polyline points="16 6 12 2 8 6"/>
        <line x1="12" y1="2" x2="12" y2="15"/>
      </svg>
      {saving ? '...' : copied ? t('share.copied') : t('share.button')}
    </button>
  )
}

/**
 * Plain-English "first thing to fix" per rule id, for the shareable summary.
 * Rule names/fixes in the report are written for the store owner reading the
 * full page; the copied summary goes to teammates, so it stays jargon-free.
 */
const PLAIN_FIX: Record<string, string> = {
  'product-schema': 'add the product details AI assistants look for (name, price, availability) in a form they can read',
  'name-description': 'make sure the product name and description are written out where AI assistants can read them',
  'price-currency': 'show the price and currency clearly so AI assistants can quote them',
  'image-quality': 'add a clear product photo AI assistants can pick up',
  'image-alt': 'add a short written description to product photos',
  'aggregate-rating': 'show customer ratings on the product page so AI assistants can mention them',
  'brand-info': 'say clearly which brand sells this product',
  'meta-description': 'add a one-line summary of the page that AI assistants can quote',
  'js-rendering': 'make sure the key product details are on the page right away, not loaded in later',
  'robots-txt-ai': 'let AI shopping assistants read the store instead of blocking them',
  'llms-txt': 'add a short guide that tells AI assistants where the key store pages are',
  'page-speed': 'speed the page up so AI assistants do not give up waiting',
  'canonical-url': 'point duplicate product pages at one main address so AI assistants are not confused',
}

/** One-paragraph summary a merchant can paste anywhere: score, first fix, link. */
export function shareSummary(data: AnalysisResponse): string {
  const host = new URL(data.url).hostname
  const topFix = data.rules
    .filter((r) => r.fix && r.status !== 'pass' && !r.collapsed)
    .sort((a, b) => (b.maxScore - b.score) - (a.maxScore - a.score))[0]
  const lines = [
    `I checked how AI shopping assistants see ${host}: ${data.score.total}/${SCORE_MAX_TOTAL}.`,
  ]
  if (topFix) {
    const plain = PLAIN_FIX[topFix.id]
    lines.push(plain ? `First thing to fix: ${plain}.` : 'There is one fix worth doing first — it is at the top of the report.')
  } else {
    lines.push('Nothing urgent came up — AI assistants can read the key details on this page.')
  }
  lines.push('Check your own store free (about a minute): https://aiviz-ten.vercel.app')
  return lines.join('\n')
}

export function CopySummaryButton({ data }: ShareButtonProps) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const text = shareSummary(data)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'share_summary_copy', { score: data.score.total })
      }
    } catch {
      window.prompt(t('share.summaryPrompt'), text)
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="
        flex items-center gap-2 px-4 py-2.5
        border border-border text-text-muted rounded-xl text-xs
        hover:border-border-hover hover:text-text-primary
        active:scale-[0.97] transition-all duration-200
      "
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
      </svg>
      {copied ? t('share.copied') : t('share.summary')}
    </button>
  )
}
