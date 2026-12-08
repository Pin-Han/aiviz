import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { AnswerRun } from '../types.js'

beforeEach(() => {
  delete process.env.KV_REST_API_URL
  delete process.env.KV_REST_API_TOKEN
  vi.resetModules()
})

function sampleRun(id = 'run-1'): AnswerRun {
  return {
    version: 1,
    id,
    host: 'demo.com',
    language: 'en',
    startedAt: '2026-11-29T00:00:00.000Z',
    context: { language: 'en' },
    rows: [
      { questionId: 'ship_cost', question: 'How much?', state: 'pending', source: 'Free over $50.' },
      { questionId: 'contact', question: 'Contact?', state: 'pending' },
    ],
  }
}

describe('answers store (in-memory)', () => {
  it('saves a run and finds it by id and by host + language', async () => {
    const store = await import('../store.js')
    await store.saveRun(sampleRun())

    expect(await store.getCachedRunId('demo.com', 'en')).toBe('run-1')
    expect(await store.getCachedRunId('demo.com', 'zh-TW')).toBeNull()
    expect((await store.getRun('run-1'))?.rows).toHaveLength(2)
    expect(await store.getRun('missing')).toBeNull()
  })

  it('merges row updates over the saved rows', async () => {
    const store = await import('../store.js')
    await store.saveRun(sampleRun())
    await store.updateRow('run-1', {
      questionId: 'ship_cost', question: 'How much?', state: 'answered', answer: 'Free over $50.', source: 'Free over $50.',
    })

    const run = await store.getRun('run-1')
    expect(run?.rows[0]).toMatchObject({ state: 'answered', answer: 'Free over $50.' })
    expect(run?.rows[1].state).toBe('pending')
  })

  it('remembers unsupported stores', async () => {
    const store = await import('../store.js')
    expect(await store.getUnsupported('locked.com')).toBeNull()
    await store.setUnsupported('locked.com', 'password_protected')
    expect(await store.getUnsupported('locked.com')).toBe('password_protected')
  })
})

describe('storageAvailable', () => {
  it('is true without Redis (local dev memory)', async () => {
    const store = await import('../store.js')
    expect(await store.storageAvailable()).toBe(true)
  })
})
