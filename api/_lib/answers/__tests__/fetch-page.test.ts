import { describe, it, expect, vi, afterEach } from 'vitest'
import { fetchPage, UnsafeUrlError } from '../fetch-page.js'

afterEach(() => vi.restoreAllMocks())

function redirect(location: string, status = 301) {
  return new Response(null, { status, headers: { location } })
}

describe('fetchPage', () => {
  it('returns status, text and the final URL after redirects', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(redirect('https://www.shop.com/'))
      .mockResolvedValueOnce(new Response('hello', { status: 200 }))

    const page = await fetchPage('https://shop.com/', {}, 1000)

    expect(page.status).toBe(200)
    expect(page.text).toBe('hello')
    expect(page.finalUrl.hostname).toBe('www.shop.com')
  })

  it('resolves relative redirects against the current URL', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(redirect('/password', 302))
      .mockResolvedValueOnce(new Response('locked', { status: 200 }))

    const page = await fetchPage('https://shop.com/', {}, 1000)

    expect(page.finalUrl.pathname).toBe('/password')
  })

  it('refuses a redirect to an internal host', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(redirect('http://127.0.0.1/admin'))

    await expect(fetchPage('https://shop.com/', {}, 1000)).rejects.toBeInstanceOf(UnsafeUrlError)
  })

  it('gives up after too many redirects', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => redirect('https://shop.com/loop'))

    await expect(fetchPage('https://shop.com/', {}, 1000)).rejects.toBeInstanceOf(UnsafeUrlError)
  })

  it('throws when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('fetch failed'))

    await expect(fetchPage('https://shop.com/', {}, 1000)).rejects.toThrow()
  })
})
