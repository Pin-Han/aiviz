import { describe, it, expect, vi, afterEach } from 'vitest'
import { parseStorefrontHtml, readPolicies, readStorefront } from '../sources.js'

afterEach(() => vi.restoreAllMocks())

const SHOPIFY_HOME = `<html><head><script>
var Shopify = Shopify || {};
Shopify.shop = "demo.myshopify.com";
Shopify.locale = "zh-TW";
Shopify.currency = {"active":"TWD","rate":"1.0"};
Shopify.country = "TW";
</script></head><body>hi</body></html>`

describe('parseStorefrontHtml', () => {
  it('reads locale, country and currency from a Shopify storefront', () => {
    expect(parseStorefrontHtml(SHOPIFY_HOME)).toEqual({
      isShopify: true, locale: 'zh-TW', country: 'TW', currency: 'TWD',
    })
  })

  it('treats a page that only loads Shopify CDN assets as Shopify', () => {
    const html = '<link rel="stylesheet" href="//cdn.shopify.com/s/files/theme.css">'
    expect(parseStorefrontHtml(html).isShopify).toBe(true)
  })

  it('reports non-Shopify pages', () => {
    expect(parseStorefrontHtml('<html><body>WooCommerce</body></html>')).toEqual({ isShopify: false })
  })
})

describe('readStorefront', () => {
  it('returns the final host and store context', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 301, headers: { location: 'https://www.demo.com/' } }))
      .mockResolvedValueOnce(new Response(SHOPIFY_HOME))

    expect(await readStorefront('demo.com')).toEqual({
      ok: true,
      storefront: { host: 'www.demo.com', locale: 'zh-TW', country: 'TW', currency: 'TWD' },
    })
  })

  it('reports password_protected before anything else', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 302, headers: { location: '/password' } }))
      .mockResolvedValueOnce(new Response(SHOPIFY_HOME))
    expect(await readStorefront('demo.com')).toEqual({ ok: false, unsupported: 'password_protected' })
  })

  it('reports not_shopify and unreachable', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('<html>plain site</html>'))
      .mockRejectedValueOnce(new TypeError('fetch failed'))
      .mockResolvedValueOnce(new Response('oops', { status: 500 }))
    expect(await readStorefront('a.com')).toEqual({ ok: false, unsupported: 'not_shopify' })
    expect(await readStorefront('b.com')).toEqual({ ok: false, unsupported: 'unreachable' })
    expect(await readStorefront('c.com')).toEqual({ ok: false, unsupported: 'unreachable' })
  })
})

describe('readPolicies', () => {
  it('reads each policy once and keeps unreadable ones as null', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input)
      if (url.endsWith('/policies/shipping-policy')) {
        return new Response('<div class="shopify-policy__body"><p>Free over $50.</p>\n\n<p>Ships in 3 days.</p></div>')
      }
      return new Response('missing', { status: 404 })
    })

    const policies = await readPolicies('demo.com', ['shipping', 'shipping', 'refund'])

    expect(spy).toHaveBeenCalledTimes(2)
    expect(policies.shipping?.url).toBe('https://demo.com/policies/shipping-policy')
    expect(policies.shipping?.text).toContain('Free over $50.')
    expect(policies.shipping?.text).toContain('\n\n')
    expect(policies.refund).toEqual({ text: null, url: 'https://demo.com/policies/refund-policy' })
  })
})
