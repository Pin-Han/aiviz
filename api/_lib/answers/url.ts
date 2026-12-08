/**
 * Store URLs come from anyone on the internet, and our server fetches them.
 * Only public hostnames get through, so the checker cannot be pointed at
 * internal addresses.
 */

const BLOCKED_SUFFIXES = ['.local', '.internal', '.localhost', '.lan', '.home.arpa']

export function isPublicHost(host: string): boolean {
  const h = host.toLowerCase().replace(/\.$/, '')
  if (!h.includes('.')) return false
  if (h === 'localhost' || BLOCKED_SUFFIXES.some((s) => h.endsWith(s))) return false
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return false
  if (h.startsWith('[') || h.includes(':')) return false
  return /^[a-z0-9.-]+$/.test(h)
}

/** The store's host, or null when the input is not a usable public store URL. */
export function normalizeStoreUrl(input: string): string | null {
  const trimmed = input.trim()
  if (!trimmed) return null
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

  let url: URL
  try {
    url = new URL(withScheme)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  if (url.username || url.password) return null
  if (url.port && url.port !== '443' && url.port !== '80') return null

  const host = url.hostname.toLowerCase()
  return isPublicHost(host) ? host : null
}
