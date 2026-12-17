/**
 * Pro waitlist storage (paid-intent experiment).
 *
 * Emails live in Upstash Redis alongside reports — the simplest store we
 * already operate. `waitlist:pro` is a sorted set (member = email,
 * score = join timestamp) so duplicates collapse and the GM can read the
 * list in join order; `waitlist:pro:meta` is a hash of per-email JSON
 * context (source, locale, scanned store host). No expiry: the list is
 * the experiment's result, not a cache.
 */

export const WAITLIST_KEY = 'waitlist:pro'
export const WAITLIST_META_KEY = 'waitlist:pro:meta'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_EMAIL_LENGTH = 254

/** Trim + lowercase; returns null when the address is not plausible. */
export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const email = raw.trim().toLowerCase()
  if (!email || email.length > MAX_EMAIL_LENGTH) return null
  if (!EMAIL_RE.test(email)) return null
  return email
}

export interface WaitlistEntry {
  email: string
  source: string
  locale: string
  storeHost: string
  joinedAt: string
}

/** Minimal Redis surface used here, so tests can pass a fake. */
export interface WaitlistStore {
  zadd: (key: string, member: { score: number; member: string }) => Promise<number | null>
  hsetnx: (key: string, field: string, value: string) => Promise<number | null>
}

/**
 * Add an email to the waitlist. Returns true when newly added, false when
 * the address was already on the list (first join wins; meta is kept).
 */
export async function addToWaitlist(
  store: WaitlistStore,
  entry: WaitlistEntry,
  now: number = Date.now(),
): Promise<boolean> {
  const added = await store.zadd(WAITLIST_KEY, { score: now, member: entry.email })
  if ((added ?? 0) > 0) {
    await store.hsetnx(WAITLIST_META_KEY, entry.email, JSON.stringify(entry))
    return true
  }
  return false
}

/** Keep only short, safe context strings from the request body. */
export function sanitizeContext(raw: unknown, maxLength = 80): string {
  if (typeof raw !== 'string') return ''
  return raw.trim().slice(0, maxLength)
}
