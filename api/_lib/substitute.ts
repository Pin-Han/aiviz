/**
 * Decides which page gets scored. A non-product input is swapped for the
 * first product page found, but only when that page carries real product
 * markup (JSON-LD Product or og:type product) — URL patterns alone are not
 * enough, since the candidates were picked by those same patterns.
 */
import type { DiscoveredProduct, PageData } from '../../shared/types.js'
import type { CrawlResult } from './crawler.js'
import { parseHtml } from './parser.js'
import { hasProductMarkup, type PageType } from './page-detector.js'

export interface AnalyzedPage {
  url: string
  crawl: CrawlResult
  data: PageData
  type: PageType
}

export async function pickAnalyzedPage(
  input: AnalyzedPage,
  candidates: DiscoveredProduct[],
  fetchCandidate: (url: string) => Promise<CrawlResult>,
): Promise<AnalyzedPage & { substituted: boolean }> {
  const kept = { ...input, substituted: false }
  if (input.type === 'product' || candidates.length === 0) return kept
  const url = candidates[0].url
  try {
    const crawl = await fetchCandidate(url)
    const data = parseHtml(crawl.html, crawl.url, crawl.crawlTimeMs)
    if (!hasProductMarkup(data)) return kept
    return { url, crawl, data, type: 'product', substituted: true }
  } catch {
    return kept
  }
}
