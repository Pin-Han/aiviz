import { describe, it, expect } from 'vitest'
import {
  getMetricsSummary,
  recordMcpToolCall,
  taipeiDateString,
  type MetricsStore,
} from '../metrics.js'

function fakeStore() {
  const values = new Map<string, unknown>()
  const hashes = new Map<string, Map<string, number>>()
  const sorted = new Map<string, Map<string, number>>()
  const expiries = new Map<string, number>()
  const store: MetricsStore = {
    incr: async (key) => {
      const next = (Number(values.get(key)) || 0) + 1
      values.set(key, next)
      return next
    },
    hincrby: async (key, field, increment) => {
      const hash = hashes.get(key) ?? new Map<string, number>()
      const next = (hash.get(field) ?? 0) + increment
      hash.set(field, next)
      hashes.set(key, hash)
      return next
    },
    set: async (key, value) => {
      values.set(key, value)
      return 'OK'
    },
    expire: async (key, seconds) => {
      expiries.set(key, seconds)
      return 1
    },
    get: async (key) => values.get(key) ?? null,
    hgetall: async (key) => {
      const hash = hashes.get(key)
      return hash ? Object.fromEntries(hash) : null
    },
    zcard: async (key) => sorted.get(key)?.size ?? 0,
    zrange: async (key, _start, _stop, _opts) => {
      const members = [...(sorted.get(key)?.entries() ?? [])].sort((a, b) => b[1] - a[1])
      return members.length ? [members[0][0], members[0][1]] : []
    },
  }
  return { store, values, sorted, expiries }
}

describe('taipeiDateString', () => {
  it('uses the Asia/Taipei calendar date', () => {
    // 2026-12-18T16:30:00Z is already 2026-12-19 in Taipei.
    expect(taipeiDateString(Date.parse('2026-12-18T16:30:00.000Z'))).toBe('2026-12-19')
    expect(taipeiDateString(Date.parse('2026-12-18T15:59:59.000Z'))).toBe('2026-12-18')
  })
})

describe('metrics summary', () => {
  it('counts MCP tool calls in total, today, and by tool', async () => {
    const { store, expiries } = fakeStore()
    const now = Date.parse('2026-12-19T01:00:00.000Z')
    await recordMcpToolCall(store, 'llms_txt_draft', now)
    await recordMcpToolCall(store, 'scan_url', now)

    const summary = await getMetricsSummary(store, now)
    expect(summary.mcp.toolCallsTotal).toBe(2)
    expect(summary.mcp.toolCallsToday).toBe(2)
    expect(summary.mcp.today).toBe('2026-12-19')
    expect(summary.mcp.toolCallsByTool).toEqual({ llms_txt_draft: 1, scan_url: 1 })
    expect(summary.mcp.lastCallAt).toBe('2026-12-19T01:00:00.000Z')
    expect(expiries.size).toBe(1)
  })

  it('reports waitlist count and latest join without leaking emails', async () => {
    const { store, sorted } = fakeStore()
    sorted.set(
      'waitlist:pro',
      new Map([
        ['first@example.com', Date.parse('2026-12-17T00:00:00.000Z')],
        ['latest@example.com', Date.parse('2026-12-18T12:00:00.000Z')],
      ]),
    )

    const summary = await getMetricsSummary(store, Date.parse('2026-12-19T01:00:00.000Z'))
    expect(summary.waitlist.count).toBe(2)
    expect(summary.waitlist.latestJoinedAt).toBe('2026-12-18T12:00:00.000Z')
    expect(JSON.stringify(summary)).not.toContain('@example.com')
  })

  it('returns zeros and nulls when nothing is recorded yet', async () => {
    const { store } = fakeStore()
    const summary = await getMetricsSummary(store, Date.parse('2026-12-19T01:00:00.000Z'))
    expect(summary.mcp.toolCallsTotal).toBe(0)
    expect(summary.mcp.toolCallsToday).toBe(0)
    expect(summary.mcp.lastCallAt).toBeNull()
    expect(summary.waitlist).toEqual({ count: 0, latestJoinedAt: null })
  })
})
