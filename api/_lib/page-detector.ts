import type { PageData } from '../../shared/types.js'

export type PageType = 'product' | 'homepage' | 'other'

/** Product URL patterns (common across Shopify, WooCommerce, CYBERBIZ, etc.) */
export const PRODUCT_PATH_PATTERNS = ['/product', '/item', '/p/', '/shop/', '/buy-', '/goods/']

/** Structured markup that says "this is a product": JSON-LD Product or og:type product. */
export function hasProductMarkup(pageData: PageData): boolean {
  return pageData.jsonLd?.['@type'] === 'Product' || pageData.openGraph.type === 'product'
}

export function detectPageType(pageData: PageData): PageType {
  // Strongest signals: JSON-LD Product type or OG type
  if (hasProductMarkup(pageData)) return 'product'

  // URL patterns
  const path = new URL(pageData.url).pathname.toLowerCase()

  // Homepage
  if (path === '/' || path === '') return 'homepage'

  if (PRODUCT_PATH_PATTERNS.some((p) => path.includes(p))) return 'product'

  return 'other'
}
