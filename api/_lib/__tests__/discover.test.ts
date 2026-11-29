import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  discoverStore,
  findPolicies,
  findProductLinks,
  findShopifyProducts,
  withScheme,
} from '../discover.js'

afterEach(() => vi.restoreAllMocks())

describe('withScheme', () => {
  it('adds https:// only when no scheme is given', () => {
    expect(withScheme('  shop.com/products/a ')).toBe('https://shop.com/products/a')
    expect(withScheme('http://shop.com')).toBe('http://shop.com')
    expect(withScheme('https://shop.com')).toBe('https://shop.com')
  })
})

describe('findProductLinks', () => {
  const html = `
    <a href="/products/blue-mug">Blue  Mug</a>
    <a href="/products/blue-mug#reviews">Blue Mug reviews</a>
    <a href="https://shop.com/products/red-mug?variant=1"><img alt=""></a>
    <a href="https://other.com/products/x">elsewhere</a>
    <a href="/about">About</a>
    <a href="mailto:hi@shop.com">mail</a>`

  it('keeps same-host product links, de-duplicated, without query or hash', () => {
    expect(findProductLinks(html, 'https://shop.com/')).toEqual([
      { url: 'https://shop.com/products/blue-mug', title: 'Blue Mug' },
      { url: 'https://shop.com/products/red-mug' },
    ])
  })

  it('stops at five links and skips the page itself', () => {
    const many = Array.from({ length: 8 }, (_, i) => `<a href="/products/p${i}">P${i}</a>`).join('')
    const page = 'https://shop.com/products/p0'
    const links = findProductLinks(many, page)
    expect(links).toHaveLength(5)
    expect(links.some((l) => l.url === page)).toBe(false)
  })
})

describe('findShopifyProducts', () => {
  it('reads handles and titles from products.json', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      Response.json({ products: [{ handle: 'blue-mug', title: 'Blue Mug' }, { handle: '' }, { title: 'no handle' }] }),
    )
    expect(await findShopifyProducts('https://shop.com')).toEqual([
      { url: 'https://shop.com/products/blue-mug', title: 'Blue Mug' },
    ])
    expect(String(spy.mock.calls[0][0])).toBe('https://shop.com/products.json?limit=5')
  })

  it('returns nothing on errors or bad JSON', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('nope', { status: 404 }))
      .mockResolvedValueOnce(new Response('<html>not json</html>'))
      .mockRejectedValueOnce(new TypeError('fetch failed'))
    expect(await findShopifyProducts('https://shop.com')).toEqual([])
    expect(await findShopifyProducts('https://shop.com')).toEqual([])
    expect(await findShopifyProducts('https://shop.com')).toEqual([])
  })
})

describe('findPolicies', () => {
  it('marks a policy found only when its own page answers', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const path = new URL(String(input)).pathname
      if (path === '/policies/shipping-policy') return new Response('ok')
      if (path === '/policies/refund-policy') return new Response('missing', { status: 404 })
      if (path === '/policies/terms-of-service') return new Response(null, { status: 302, headers: { location: '/' } })
      if (path === '/') return new Response('home')
      throw new TypeError('fetch failed')
    })

    expect(await findPolicies('https://shop.com')).toEqual([
      { kind: 'shipping', url: 'https://shop.com/policies/shipping-policy', found: true },
      { kind: 'refund', url: 'https://shop.com/policies/refund-policy', found: false },
      { kind: 'terms', url: 'https://shop.com/policies/terms-of-service', found: false },
      { kind: 'contact', url: 'https://shop.com/policies/contact-information', found: false },
    ])
  })
})

describe('findPolicies on localized stores', () => {
  it('counts a redirect to a locale-prefixed policy page as found', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const path = new URL(String(input)).pathname
      if (path === '/policies/shipping-policy') {
        return new Response(null, { status: 301, headers: { location: '/en/policies/shipping-policy/' } })
      }
      if (path === '/en/policies/shipping-policy/') return new Response('ok')
      if (path === '/policies/refund-policy') {
        return new Response(null, { status: 302, headers: { location: '/en/policies/refund-policy-old' } })
      }
      if (path === '/en/policies/refund-policy-old') return new Response('ok')
      return new Response('missing', { status: 404 })
    })
    const found = await findPolicies('https://shop.com')
    expect(found.map((p) => p.found)).toEqual([true, false, false, false])
  })
})

describe('discoverStore', () => {
  it('lists only links for non-Shopify sites', async () => {
    const spy = vi.spyOn(globalThis, 'fetch')
    const found = await discoverStore('http://shop.com/', '<a href="/product/a">A</a>', false)
    expect(found).toEqual({ policies: [], products: [{ url: 'https://shop.com/product/a', title: 'A' }] })
    expect(spy).not.toHaveBeenCalled()
  })

  it('prefers products linked from the entered page over products.json order', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = new URL(String(input))
      if (url.pathname === '/products.json') {
        return Response.json({ products: [{ handle: 'b', title: 'B' }, { handle: 'a', title: 'A json' }] })
      }
      return new Response('', { status: 404 })
    })
    const found = await discoverStore('https://shop.com/', '<a href="/products/a">A link</a>', true)
    expect(found.products).toEqual([
      { url: 'https://shop.com/products/a', title: 'A link' },
      { url: 'https://shop.com/products/b', title: 'B' },
    ])
  })

  it('keeps only /products/ page links for Shopify stores', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = new URL(String(input))
      if (url.pathname === '/products.json') return Response.json({ products: [] })
      return new Response('', { status: 404 })
    })
    const html = '<a href="/pages/product-care">Care</a><a href="/products/a">A</a>'
    const found = await discoverStore('https://shop.com/', html, true)
    expect(found.products).toEqual([{ url: 'https://shop.com/products/a', title: 'A' }])
  })

  it('falls back to page links when products.json is empty', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = new URL(String(input))
      if (url.pathname === '/products.json') return Response.json({ products: [] })
      return new Response('ok')
    })
    const found = await discoverStore('https://shop.com/', '<a href="/products/a">A</a>', true)
    expect(found.policies).toHaveLength(4)
    expect(found.products).toEqual([{ url: 'https://shop.com/products/a', title: 'A' }])
  })
})
