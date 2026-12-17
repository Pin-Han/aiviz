import { describe, it, expect } from 'vitest'
import {
  addToWaitlist,
  normalizeEmail,
  sanitizeContext,
  WAITLIST_KEY,
  WAITLIST_META_KEY,
  type WaitlistStore,
} from '../waitlist.js'

describe('normalizeEmail', () => {
  it('trims and lowercases a valid address', () => {
    expect(normalizeEmail('  Merchant@Example.COM ')).toBe('merchant@example.com')
  })

  it('rejects missing or malformed addresses', () => {
    expect(normalizeEmail(undefined)).toBeNull()
    expect(normalizeEmail('')).toBeNull()
    expect(normalizeEmail('not-an-email')).toBeNull()
    expect(normalizeEmail('a@b')).toBeNull()
    expect(normalizeEmail('a b@example.com')).toBeNull()
    expect(normalizeEmail(42)).toBeNull()
  })
})

describe('addToWaitlist', () => {
  function fakeStore() {
    const members = new Map<string, number>()
    const meta = new Map<string, string>()
    const store: WaitlistStore = {
      zadd: async (key, { score, member }) => {
        expect(key).toBe(WAITLIST_KEY)
        if (members.has(member)) return 0
        members.set(member, score)
        return 1
      },
      hsetnx: async (key, field, value) => {
        expect(key).toBe(WAITLIST_META_KEY)
        if (meta.has(field)) return 0
        meta.set(field, value)
        return 1
      },
    }
    return { store, members, meta }
  }

  const entry = {
    email: 'merchant@example.com',
    source: 'result_page',
    locale: 'en',
    storeHost: 'shop.example.com',
    joinedAt: '2026-12-17T00:00:00.000Z',
  }

  it('adds a new email with metadata', async () => {
    const { store, members, meta } = fakeStore()
    await expect(addToWaitlist(store, entry, 123)).resolves.toBe(true)
    expect(members.get(entry.email)).toBe(123)
    expect(JSON.parse(meta.get(entry.email) ?? '{}')).toMatchObject({ source: 'result_page' })
  })

  it('collapses duplicates and keeps the first join', async () => {
    const { store, members } = fakeStore()
    await addToWaitlist(store, entry, 123)
    await expect(addToWaitlist(store, entry, 456)).resolves.toBe(false)
    expect(members.get(entry.email)).toBe(123)
    expect(members.size).toBe(1)
  })
})

describe('sanitizeContext', () => {
  it('keeps short strings and drops non-strings', () => {
    expect(sanitizeContext(' result_page ')).toBe('result_page')
    expect(sanitizeContext(undefined)).toBe('')
    expect(sanitizeContext('x'.repeat(200))).toHaveLength(80)
  })
})
