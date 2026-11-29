import type { PageData } from '../../shared/types.js'

export type PageType = 'product' | 'homepage' | 'other'

/** Product URL patterns (common across Shopify, WooCommerce, CYBERBIZ, etc.) */
export const PRODUCT_PATH_PATTERNS = ['/product', '/item', '/p/', '/shop/', '/buy-', '/goods/']

export function detectPageType(pageData: PageData): PageType {
  // Strongest signal: JSON-LD Product type
  if (pageData.jsonLd && pageData.jsonLd['@type'] === 'Product') return 'product'

  // OG type
  if (pageData.openGraph.type === 'product') return 'product'

  // URL patterns
  const path = new URL(pageData.url).pathname.toLowerCase()

  // Homepage
  if (path === '/' || path === '') return 'homepage'

  if (PRODUCT_PATH_PATTERNS.some((p) => path.includes(p))) return 'product'

  return 'other'
}
