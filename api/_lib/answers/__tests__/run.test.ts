import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const HOME = '<script>Shopify.shop = "demo.myshopify.com";Shopify.locale = "en";Shopify.country = "US";Shopify.currency = {"active":"USD","rate":"1.0"};</script>'
const UCP = '{"ucp":{"capabilities":{"dev.ucp.common.ask":[{"version":"draft"}]}}}'
const POLICY = '<div class="shopify-policy__body"><p>Shipping is free on orders over $50 within the US.</p>\n\n<p>Orders arrive in 3-5 business days after dispatch.</p></div>'

interface Shop {
  ucpStatus?: number
  answer?: (query: string) => string
  mcpStatus?: number
}

function installShop(shop: Shop = {}) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const url = new URL(String(input))
    if (url.pathname === '/') return new Response(HOME)
    if (url.pathname === '/.well-known/ucp') {
      return shop.ucpStatus ? new Response('no', { status: shop.ucpStatus }) : new Response(UCP)
    }
    if (url.pathname.startsWith('/policies/')) return new Response(POLICY)
    if (url.pathname === '/api/ucp/mcp') {
      if (shop.mcpStatus) return new Response('err', { status: shop.mcpStatus })
      const query = JSON.parse(String(init?.body)).params.arguments.ask.query as string
      const plain = shop.answer ? shop.answer(query) : 'Shipping is free over $50.'
      return Response.json({ result: { structuredContent: { answer: { plain } } } })
    }
    return new Response('not found', { status: 404 })
  })
}

function mcpCalls(spy: ReturnType<typeof installShop>) {
  return spy.mock.calls.filter(([input]) => String(input).endsWith('/api/ucp/mcp')).length
}

beforeEach(() => {
  delete process.env.KV_REST_API_URL
  delete process.env.KV_REST_API_TOKEN
  vi.resetModules()
})
afterEach(() => vi.restoreAllMocks())

describe('buildRows', () => {
  it('quotes the matching paragraph and explains missing sources', async () => {
    const { buildRows } = await import('../run.js')
    const rows = buildRows('zh-TW', '台灣', {
      shipping: { text: 'Shipping is free on orders over $50 within the US.\n\nOrders arrive in 3-5 business days.', url: 'https://d.com/policies/shipping-policy' },
      refund: { text: null, url: 'https://d.com/policies/refund-policy' },
      terms: { text: 'These terms govern your use of this website and all content on it.', url: 'https://d.com/policies/terms-of-service' },
    })

    expect(rows).toHaveLength(7)
    expect(rows[0].question).toContain('寄到台灣')
    expect(rows[0].source).toContain('free')
    expect(rows[0].sourceUrl).toBe('https://d.com/policies/shipping-policy')
    expect(rows.find((r) => r.questionId === 'return_window')?.sourceGap).toBe('unreadable')
    expect(rows.find((r) => r.questionId === 'payment')?.sourceGap).toBe('not_covered')
    expect(rows.find((r) => r.questionId === 'contact')?.sourceGap).toBe('unreadable')
    expect(rows.every((r) => r.state === 'pending')).toBe(true)
  })
})

describe('startRun', () => {
  it('rejects unusable URLs', async () => {
    const { startRun } = await import('../run.js')
    expect(await startRun({ url: 'localhost', uiLocale: 'en', ip: '1.1.1.1' })).toEqual({ kind: 'invalid_url' })
  })

  it('prepares seven pending rows in the store language', async () => {
    installShop()
    const { startRun } = await import('../run.js')
    const outcome = await startRun({ url: 'demo.com', uiLocale: 'zh-TW', ip: '1.1.1.1' })

    expect(outcome.kind).toBe('ok')
    if (outcome.kind !== 'ok') return
    expect(outcome.view.host).toBe('demo.com')
    expect(outcome.view.language).toBe('en')
    expect(outcome.view.cachedAt).toBeNull()
    expect(outcome.view.rows).toHaveLength(7)
    expect(outcome.view.rows[0].question).toContain('United States')
  })

  it('serves a cached run without spending the daily quota', async () => {
    installShop()
    const { startRun } = await import('../run.js')
    const first = await startRun({ url: 'demo.com', uiLocale: 'en', ip: '2.2.2.2' })
    for (let i = 0; i < 6; i++) {
      const again = await startRun({ url: 'https://demo.com/products/x', uiLocale: 'en', ip: '2.2.2.2' })
      expect(again.kind).toBe('ok')
      if (again.kind === 'ok' && first.kind === 'ok') {
        expect(again.view.runId).toBe(first.view.runId)
        expect(again.view.cachedAt).not.toBeNull()
      }
    }
  })

  it('stops a sixth new check from the same IP', async () => {
    installShop()
    const { startRun } = await import('../run.js')
    for (let i = 0; i < 5; i++) {
      expect((await startRun({ url: `shop${i}.com`, uiLocale: 'en', ip: '3.3.3.3' })).kind).toBe('ok')
    }
    expect(await startRun({ url: 'shop9.com', uiLocale: 'en', ip: '3.3.3.3' })).toEqual({ kind: 'rate_limited' })
  })

  it('reports no_ask and remembers it for an hour', async () => {
    const spy = installShop({ ucpStatus: 404 })
    const { startRun } = await import('../run.js')
    expect(await startRun({ url: 'demo.com', uiLocale: 'en', ip: '4.4.4.4' })).toEqual({ kind: 'unsupported', reason: 'no_ask' })
    const callsBefore = spy.mock.calls.length
    expect(await startRun({ url: 'demo.com', uiLocale: 'en', ip: '4.4.4.4' })).toEqual({ kind: 'unsupported', reason: 'no_ask' })
    expect(spy.mock.calls.length).toBe(callsBefore)
  })

  it('does not remember unreachable stores', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fetch failed'))
    const { startRun } = await import('../run.js')
    expect(await startRun({ url: 'down.com', uiLocale: 'en', ip: '5.5.5.5' })).toEqual({ kind: 'unsupported', reason: 'unreachable' })
    const callsBefore = spy.mock.calls.length
    await startRun({ url: 'down.com', uiLocale: 'en', ip: '5.5.5.5' })
    expect(spy.mock.calls.length).toBeGreaterThan(callsBefore)
  })
})

describe('askOne', () => {
  async function startDemo(shop: Shop) {
    const spy = installShop(shop)
    const mod = await import('../run.js')
    const outcome = await mod.startRun({ url: 'demo.com', uiLocale: 'en', ip: '6.6.6.6' })
    if (outcome.kind !== 'ok') throw new Error('expected ok')
    return { spy, ...mod, runId: outcome.view.runId }
  }

  it('stores the answer and never asks the same question twice', async () => {
    const { spy, askOne, runId } = await startDemo({})
    const row = await askOne(runId, 'ship_cost')
    expect(row).toMatchObject({ state: 'answered', answer: 'Shipping is free over $50.' })
    expect(row?.flag).toBeUndefined()

    await askOne(runId, 'ship_cost')
    expect(mcpCalls(spy)).toBe(1)
  })

  it('flags likely non-answers, except for the contact question', async () => {
    const { askOne, runId } = await startDemo({ answer: () => "I don't have that information. Please contact customer service." })
    expect((await askOne(runId, 'ship_time'))?.flag).toBe('maybe_unanswered')
    expect((await askOne(runId, 'contact'))?.flag).toBeUndefined()
  })

  it('flags contradictions first', async () => {
    const { askOne, runId } = await startDemo({ answer: () => 'The shipping zones conflict with the policy, so it is not specified.' })
    expect((await askOne(runId, 'ship_intl'))?.flag).toBe('contradiction')
  })

  it('marks failures as error and lets them be asked again', async () => {
    const { askOne, runId } = await startDemo({ mcpStatus: 500 })
    expect(await askOne(runId, 'payment')).toMatchObject({ state: 'error', error: 'http_500' })

    vi.restoreAllMocks()
    installShop({})
    expect((await askOne(runId, 'payment'))?.state).toBe('answered')
  })

  it('returns null for unknown runs or questions', async () => {
    const { askOne, runId } = await startDemo({})
    expect(await askOne('nope', 'ship_cost')).toBeNull()
    expect(await askOne(runId, 'product_price')).toBeNull()
  })
})
