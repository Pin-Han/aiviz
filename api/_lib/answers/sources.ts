/**
 * 移植自 shopify-seo-checkup app/services/answers/（commit 984e7ca），之後獨立維護。
 *
 * What the store itself says, read from public pages only — we have no admin
 * access. The homepage gives the store's language, country and currency
 * (the `Shopify.*` globals every storefront sets); the policy pages give the
 * text to set beside each AI answer.
 */
import * as cheerio from 'cheerio'
import { fetchPage } from './fetch-page.js'
import type { PolicyKind, Storefront, Unsupported } from './types.js'

const USER_AGENT = 'AIViz/1.0 (+https://ai-vision-check-pink.vercel.app/about)'
const PAGE_TIMEOUT_MS = 6_000

export function parseStorefrontHtml(html: string): {
  isShopify: boolean
  locale?: string
  country?: string
  currency?: string
} {
  const isShopify = /Shopify\.shop\s*=/.test(html) || html.includes('cdn.shopify.com')
  if (!isShopify) return { isShopify: false }
  const pick = (re: RegExp) => html.match(re)?.[1]
  const out: { isShopify: boolean; locale?: string; country?: string; currency?: string } = { isShopify: true }
  const locale = pick(/Shopify\.locale\s*=\s*"([^"]+)"/)
  const country = pick(/Shopify\.country\s*=\s*"([^"]+)"/)
  const currency = pick(/Shopify\.currency\s*=\s*\{[^}]*"active"\s*:\s*"([A-Z]{3})"/)
  if (locale) out.locale = locale
  if (country) out.country = country
  if (currency) out.currency = currency
  return out
}

export type StorefrontResult =
  | { ok: true; storefront: Storefront }
  | { ok: false; unsupported: Unsupported }

export async function readStorefront(host: string): Promise<StorefrontResult> {
  let page
  try {
    page = await fetchPage(
      `https://${host}/`,
      { headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' } },
      PAGE_TIMEOUT_MS,
    )
  } catch {
    return { ok: false, unsupported: 'unreachable' }
  }
  if (page.finalUrl.pathname.replace(/\/$/, '') === '/password') {
    return { ok: false, unsupported: 'password_protected' }
  }
  if (page.status < 200 || page.status >= 300) return { ok: false, unsupported: 'unreachable' }

  const parsed = parseStorefrontHtml(page.text)
  if (!parsed.isShopify) return { ok: false, unsupported: 'not_shopify' }

  const storefront: Storefront = { host: page.finalUrl.hostname }
  if (parsed.locale) storefront.locale = parsed.locale
  if (parsed.country) storefront.country = parsed.country
  if (parsed.currency) storefront.currency = parsed.currency
  return { ok: true, storefront }
}

export const POLICY_PATHS: Record<PolicyKind, string> = {
  shipping: '/policies/shipping-policy',
  refund: '/policies/refund-policy',
  terms: '/policies/terms-of-service',
  contact: '/policies/contact-information',
}

export type PolicyTexts = Partial<Record<PolicyKind, { text: string | null; url: string }>>

async function fetchPolicyText(host: string, path: string): Promise<string | null> {
  try {
    const page = await fetchPage(`https://${host}${path}`, { headers: { 'User-Agent': USER_AGENT } }, PAGE_TIMEOUT_MS)
    if (page.status < 200 || page.status >= 300) return null
    const $ = cheerio.load(page.text)
    const body = $('.shopify-policy__body').text() || $('main').text()
    const text = body.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim()
    return text.length > 0 ? text : null
  } catch {
    return null
  }
}

/** Up to four requests, in parallel, so the start of a run stays fast. */
export async function readPolicies(host: string, kinds: PolicyKind[]): Promise<PolicyTexts> {
  const unique = [...new Set(kinds)]
  const texts = await Promise.all(unique.map((kind) => fetchPolicyText(host, POLICY_PATHS[kind])))
  const out: PolicyTexts = {}
  unique.forEach((kind, i) => {
    out[kind] = { text: texts[i], url: `https://${host}${POLICY_PATHS[kind]}` }
  })
  return out
}
