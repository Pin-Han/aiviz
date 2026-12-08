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

  it('refuses a redirect to a non-default port', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(redirect('https://shop.com:8443/admin'))

    await expect(fetchPage('https://shop.com/', {}, 1000)).rejects.toBeInstanceOf(UnsafeUrlError)
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('accepts an explicit :443', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(redirect('https://shop.com:443/next'))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))

    expect((await fetchPage('https://shop.com/', {}, 1000)).text).toBe('ok')
  })

  it('refuses a body over 2 MB', async () => {
    const chunk = new Uint8Array(500_000)
    let sent = 0
    const body = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (sent >= 5) return controller.close()
        sent++
        controller.enqueue(chunk)
      },
    })
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body, { status: 200 }))

    await expect(fetchPage('https://shop.com/', {}, 1000)).rejects.toThrow('response_too_large')
  })

  it('decodes the body as UTF-8', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('運費 €5', { status: 200 }))

    expect((await fetchPage('https://shop.com/', {}, 1000)).text).toBe('運費 €5')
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
