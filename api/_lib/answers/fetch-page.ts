import { isPublicHost } from './url.js'

/**
 * GET a page, following redirects by hand so every hop is checked: a store
 * may redirect, but never to plain http, another port or an internal
 * address. The timeout covers the body as well as the headers, and the body
 * is capped so a huge page cannot exhaust the function's memory.
 */

export class UnsafeUrlError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'UnsafeUrlError'
  }
}

export interface FetchedPage {
  status: number
  finalUrl: URL
  text: string
}

const MAX_REDIRECTS = 5
const MAX_BODY_BYTES = 2_000_000

async function readCapped(res: Response): Promise<string> {
  if (!res.body) return ''
  const reader = res.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      throw new UnsafeUrlError('response_too_large')
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder('utf-8').decode(bytes)
}

export async function fetchPage(url: string, init: RequestInit, timeoutMs: number): Promise<FetchedPage> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let current = new URL(url)
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const badPort = current.port && current.port !== '443'
      if (current.protocol !== 'https:' || badPort || !isPublicHost(current.hostname)) {
        throw new UnsafeUrlError(`unsafe_url:${current.href}`)
      }
      const res = await fetch(current, { ...init, redirect: 'manual', signal: controller.signal })
      const location = res.headers.get('location')
      if (res.status >= 300 && res.status < 400 && location) {
        await res.body?.cancel()
        current = new URL(location, current)
        continue
      }
      return { status: res.status, finalUrl: current, text: await readCapped(res) }
    }
    throw new UnsafeUrlError('too_many_redirects')
  } finally {
    clearTimeout(timer)
  }
}
