import { isPublicHost } from './url.js'

/**
 * GET a page, following redirects by hand so every hop is checked: a store
 * may redirect, but never to plain http or an internal address. The timeout
 * covers the body as well as the headers.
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

export async function fetchPage(url: string, init: RequestInit, timeoutMs: number): Promise<FetchedPage> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let current = new URL(url)
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      if (current.protocol !== 'https:' || !isPublicHost(current.hostname)) {
        throw new UnsafeUrlError(`unsafe_url:${current.href}`)
      }
      const res = await fetch(current, { ...init, redirect: 'manual', signal: controller.signal })
      const location = res.headers.get('location')
      if (res.status >= 300 && res.status < 400 && location) {
        current = new URL(location, current)
        continue
      }
      return { status: res.status, finalUrl: current, text: await res.text() }
    }
    throw new UnsafeUrlError('too_many_redirects')
  } finally {
    clearTimeout(timer)
  }
}
