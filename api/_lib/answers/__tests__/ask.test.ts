import { describe, it, expect, vi, afterEach } from 'vitest'
import { agentProfileUrl, askBusiness, checkAskSupport } from '../ask.js'

afterEach(() => {
  vi.restoreAllMocks()
  delete process.env.UCP_AGENT_PROFILE_URL
  delete process.env.PUBLIC_SITE_URL
})

const UCP_WITH_ASK = JSON.stringify({ ucp: { capabilities: { 'dev.ucp.common.ask': [{ version: 'draft' }] } } })

describe('agentProfileUrl', () => {
  it('defaults to the production site', () => {
    expect(agentProfileUrl()).toBe('https://ai-vision-check-pink.vercel.app/ucp/agent-profile.json')
  })

  it('follows PUBLIC_SITE_URL and the explicit override', () => {
    process.env.PUBLIC_SITE_URL = 'https://preview.example.com/'
    expect(agentProfileUrl()).toBe('https://preview.example.com/ucp/agent-profile.json')
    process.env.UCP_AGENT_PROFILE_URL = 'https://elsewhere.example.com/p.json'
    expect(agentProfileUrl()).toBe('https://elsewhere.example.com/p.json')
  })
})

describe('checkAskSupport', () => {
  it('returns null when the store declares Ask', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(UCP_WITH_ASK))
    expect(await checkAskSupport('shop.com')).toBeNull()
  })

  it('reports no_ask on 404 or a profile without Ask', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('nope', { status: 404 }))
      .mockResolvedValueOnce(new Response('{"ucp":{}}'))
    expect(await checkAskSupport('shop.com')).toBe('no_ask')
    expect(await checkAskSupport('shop.com')).toBe('no_ask')
  })

  it('reports password_protected when redirected to /password', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 302, headers: { location: '/password' } }))
      .mockResolvedValueOnce(new Response('<html>locked</html>'))
    expect(await checkAskSupport('shop.com')).toBe('password_protected')
  })

  it('reports unreachable on network errors and 5xx', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new TypeError('fetch failed'))
      .mockResolvedValueOnce(new Response('down', { status: 503 }))
    expect(await checkAskSupport('shop.com')).toBe('unreachable')
    expect(await checkAskSupport('shop.com')).toBe('unreachable')
  })
})

describe('askBusiness', () => {
  it('sends the question with our agent profile and reads the plain answer', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      Response.json({ result: { structuredContent: { answer: { plain: '  Free over $50.  ' } } } }),
    )

    const result = await askBusiness('shop.com', 'How much is shipping?', { language: 'en', currency: undefined })

    expect(result).toEqual({ ok: true, answer: 'Free over $50.', unavailable: false })
    const [url, init] = spy.mock.calls[0]
    expect(String(url)).toBe('https://shop.com/api/ucp/mcp')
    const body = JSON.parse(String(init?.body))
    expect(body.params.name).toBe('ask_business')
    expect(body.params.arguments.ask).toEqual({ query: 'How much is shipping?', context: { language: 'en' } })
    expect(body.params.arguments.meta['ucp-agent'].profile).toBe(agentProfileUrl())
  })

  it('falls back to text content and notices ask_unavailable', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      Response.json({
        result: {
          content: [{ text: 'Not available now.' }],
          structuredContent: { messages: [{ code: 'ask_unavailable' }] },
        },
      }),
    )
    expect(await askBusiness('shop.com', 'q', {})).toEqual({ ok: true, answer: 'Not available now.', unavailable: true })
  })

  it('reports http, rpc and empty-answer failures', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('x', { status: 429 }))
      .mockResolvedValueOnce(Response.json({ error: { message: 'rate limited' } }))
      .mockResolvedValueOnce(Response.json({ result: { structuredContent: { answer: { plain: ' ' } } } }))
    expect(await askBusiness('shop.com', 'q', {})).toEqual({ ok: false, error: 'http_429' })
    expect(await askBusiness('shop.com', 'q', {})).toEqual({ ok: false, error: 'rate limited' })
    expect(await askBusiness('shop.com', 'q', {})).toEqual({ ok: false, error: 'empty_answer' })
  })
})
