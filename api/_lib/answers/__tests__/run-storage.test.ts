import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

// A Redis client whose every command fails, like a suspended Upstash database.
vi.mock('../../redis.js', () => {
  const broken = new Proxy({}, {
    get: () => () => Promise.reject(new TypeError('res.map is not a function')),
  })
  return { getRedis: () => broken }
})

beforeEach(() => {
  vi.resetModules()
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})

afterEach(() => vi.restoreAllMocks())

describe('startRun when Redis fails', () => {
  it('reports storage_unavailable before any outbound fetch', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const { startRun } = await import('../run.js')
    expect(await startRun({ url: 'https://demo.com', uiLocale: 'en', ip: '1.2.3.4' }))
      .toEqual({ kind: 'storage_unavailable' })
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('storageAvailable is false', async () => {
    const { storageAvailable } = await import('../store.js')
    expect(await storageAvailable()).toBe(false)
  })
})
