import { describe, it, expect, vi } from 'vitest'
import type { CrawlResult } from '../crawler.js'
import { parseHtml } from '../parser.js'
import { pickAnalyzedPage } from '../substitute.js'

function crawl(url: string, html: string): CrawlResult {
  return { url, html, crawlTimeMs: 10 }
}

function input(url: string, html: string, type: 'product' | 'homepage' | 'other') {
  const c = crawl(url, html)
  return { url, crawl: c, data: parseHtml(c.html, c.url, c.crawlTimeMs), type }
}

const home = input('https://shop.com/', '<html><head><title>Home</title></head></html>', 'homepage')
const productJsonLd = '<html><head><script type="application/ld+json">{"@type":"Product","name":"Mug"}</script></head></html>'
const productOg = '<html><head><meta property="og:type" content="product"></head></html>'

describe('pickAnalyzedPage', () => {
  it('keeps a product input without fetching', async () => {
    const page = input('https://shop.com/products/a', productJsonLd, 'product')
    const fetchCandidate = vi.fn()
    const out = await pickAnalyzedPage(page, [{ url: 'https://shop.com/products/b' }], fetchCandidate)
    expect(out).toEqual({ ...page, substituted: false })
    expect(fetchCandidate).not.toHaveBeenCalled()
  })

  it('keeps the input when there are no candidates', async () => {
    const fetchCandidate = vi.fn()
    expect(await pickAnalyzedPage(home, [], fetchCandidate)).toEqual({ ...home, substituted: false })
    expect(fetchCandidate).not.toHaveBeenCalled()
  })

  it('substitutes a candidate with JSON-LD Product', async () => {
    const url = 'https://shop.com/products/a'
    const fetchCandidate = vi.fn(async (u: string) => crawl(u, productJsonLd))
    const out = await pickAnalyzedPage(home, [{ url }], fetchCandidate)
    expect(fetchCandidate).toHaveBeenCalledWith(url)
    expect(out.substituted).toBe(true)
    expect(out.url).toBe(url)
    expect(out.type).toBe('product')
    expect(out.data.jsonLd?.['@type']).toBe('Product')
  })

  it('substitutes a candidate with og:type product', async () => {
    const url = 'https://shop.com/products/b'
    const out = await pickAnalyzedPage(home, [{ url }], async (u) => crawl(u, productOg))
    expect(out.substituted).toBe(true)
    expect(out.url).toBe(url)
    expect(out.type).toBe('product')
  })

  it('keeps the input when the candidate has no product markup', async () => {
    const out = await pickAnalyzedPage(
      home,
      [{ url: 'https://shop.com/shop/' }],
      async (u) => crawl(u, '<html><head><title>Shop</title></head></html>'),
    )
    expect(out).toEqual({ ...home, substituted: false })
  })

  it('keeps the input when fetching the candidate throws', async () => {
    const out = await pickAnalyzedPage(home, [{ url: 'https://shop.com/products/a' }], async () => {
      throw new Error('HTTP 500')
    })
    expect(out).toEqual({ ...home, substituted: false })
  })
})
