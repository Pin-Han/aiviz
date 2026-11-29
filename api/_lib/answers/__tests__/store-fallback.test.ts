import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { AnswerRun } from '../types.js'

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

const run: AnswerRun = {
  version: 1,
  id: 'run-x',
  host: 'demo.com',
  language: 'en',
  startedAt: '2026-11-29T00:00:00.000Z',
  context: {},
  rows: [{ questionId: 'ship_cost', question: 'How much?', state: 'pending' }],
}

describe('answers store when Redis fails', () => {
  it('keeps working in memory', async () => {
    const store = await import('../store.js')
    await store.saveRun(run)
    expect(await store.getCachedRunId('demo.com', 'en')).toBe('run-x')

    await store.updateRow('run-x', { ...run.rows[0], state: 'answered', answer: 'Free.' })
    expect((await store.getRun('run-x'))?.rows[0]).toMatchObject({ state: 'answered', answer: 'Free.' })

    await store.setUnsupported('locked.com', 'password_protected')
    expect(await store.getUnsupported('locked.com')).toBe('password_protected')

    expect(await store.acquireAskLock('run-x', 'ship_cost')).toBe(true)
    expect(await store.acquireAskLock('run-x', 'ship_cost')).toBe(false)
    await store.releaseAskLock('run-x', 'ship_cost')
    expect(await store.acquireAskLock('run-x', 'ship_cost')).toBe(true)
  })

  it('warns once, not on every call', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const store = await import('../store.js')
    await store.getUnsupported('a.com')
    await store.getUnsupported('b.com')
    expect(warn).toHaveBeenCalledTimes(1)
  })
})
