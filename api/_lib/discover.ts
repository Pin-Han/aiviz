/**
 * Finds the pages that matter for an AI check, starting from whatever URL
 * the user typed: the four Shopify policy pages and a few product pages.
 * Every request goes through fetchPage (https, public hosts, each redirect
 * checked), and nothing here throws — a page we cannot read is "not found".
 */
import * as cheerio from 'cheerio'
import type { DiscoveredPolicy, DiscoveredProduct } from '../../shared/types.js'
import { fetchPage } from './answers/fetch-page.js'
import { POLICY_PATHS } from './answers/sources.js'
import type { PolicyKind } from './answers/types.js'
import { PRODUCT_PATH_PATTERNS } from './page-detector.js'

const TIMEOUT_MS = 5_000
const MAX_PRODUCTS = 5
const USER_AGENT = 'AIViz/1.0 (+https://ai-vision-check-pink.vercel.app/about)'
const POLICY_KINDS: PolicyKind[] = ['shipping', 'refund', 'terms', 'contact']
/** Shopify product pages always live under /products/. */
const SHOPIFY_PRODUCT_PATTERNS = ['/products/']

/** "shop.com/x" → "https://shop.com/x"; input that already has a scheme is kept. */
export function withScheme(input: string): string {
  const trimmed = input.trim()
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

async function policyFound(origin: string, path: string): Promise<boolean> {
  try {
    const page = await fetchPage(`${origin}${path}`, { headers: { 'User-Agent': USER_AGENT } }, TIMEOUT_MS)
    return page.status >= 200 && page.status < 300 && page.finalUrl.pathname.replace(/\/$/, '').endsWith(path)
  } catch {
    return false
  }
}

export async function findPolicies(origin: string): Promise<DiscoveredPolicy[]> {
  const found = await Promise.all(POLICY_KINDS.map((kind) => policyFound(origin, POLICY_PATHS[kind])))
  return POLICY_KINDS.map((kind, i) => ({ kind, url: `${origin}${POLICY_PATHS[kind]}`, found: found[i] }))
}

export async function findShopifyProducts(origin: string): Promise<DiscoveredProduct[]> {
  try {
    const page = await fetchPage(
      `${origin}/products.json?limit=${MAX_PRODUCTS}`,
      { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } },
      TIMEOUT_MS,
    )
    if (page.status < 200 || page.status >= 300) return []
    const data = JSON.parse(page.text) as { products?: Array<{ handle?: unknown; title?: unknown }> }
    return (data.products ?? [])
      .filter((p): p is { handle: string; title?: unknown } => typeof p.handle === 'string' && p.handle.length > 0)
      .slice(0, MAX_PRODUCTS)
      .map((p) => {
        const url = `${origin}/products/${encodeURIComponent(p.handle)}`
        return typeof p.title === 'string' && p.title.trim() ? { url, title: p.title.trim().slice(0, 120) } : { url }
      })
  } catch {
    return []
  }
}

/** Same-host links that look like product pages, as https URLs without query or hash. */
export function findProductLinks(
  html: string,
  pageUrl: string,
  patterns: string[] = PRODUCT_PATH_PATTERNS,
): DiscoveredProduct[] {
  const base = new URL(pageUrl)
  const self = `https://${base.hostname}${base.pathname}`
  const $ = cheerio.load(html)
  const seen = new Set<string>([self])
  const out: DiscoveredProduct[] = []
  $('a[href]').each((_, el) => {
    if (out.length >= MAX_PRODUCTS) return false
    let url: URL
    try {
      url = new URL($(el).attr('href') ?? '', base)
    } catch {
      return
    }
    if (url.hostname !== base.hostname) return
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return
    const path = url.pathname.toLowerCase()
    if (!patterns.some((p) => path.includes(p))) return
    const href = `https://${url.hostname}${url.pathname}`
    if (seen.has(href)) return
    seen.add(href)
    const title = $(el).text().replace(/\s+/g, ' ').trim().slice(0, 120)
    out.push(title ? { url: href, title } : { url: href })
  })
  return out
}

export async function discoverStore(
  pageUrl: string,
  html: string,
  isShopify: boolean,
): Promise<{ policies: DiscoveredPolicy[]; products: DiscoveredProduct[] }> {
  if (!isShopify) return { policies: [], products: findProductLinks(html, pageUrl) }
  const origin = `https://${new URL(pageUrl).hostname}`
  const [policies, products] = await Promise.all([findPolicies(origin), findShopifyProducts(origin)])
  // Products linked from the entered page first (what the shop features), then
  // products.json to fill up; the first occurrence of a URL keeps its place.
  const merged = new Map<string, DiscoveredProduct>()
  for (const p of [...findProductLinks(html, pageUrl, SHOPIFY_PRODUCT_PATTERNS), ...products]) {
    const prev = merged.get(p.url)
    if (!prev) merged.set(p.url, p)
    else if (!prev.title && p.title) merged.set(p.url, { url: p.url, title: p.title })
  }
  return { policies, products: [...merged.values()].slice(0, MAX_PRODUCTS) }
}
