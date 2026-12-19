import type { VercelRequest, VercelResponse } from '@vercel/node'
import { MCP_RATE_LIMIT_GLOBAL, MCP_RATE_LIMIT_PER_IP } from '../shared/constants.js'
import { getClientIp } from './_lib/client-ip.js'
import {
  MCP_TOOLS,
  fixPriorities,
  llmsTxtDraft,
  rpcError,
  rpcResult,
  summarizeScan,
  toolText,
  type JsonRpcRequest,
} from './_lib/mcp.js'
import { recordMcpToolCall, type MetricsStore } from './_lib/metrics.js'
import { checkRateLimit } from './_lib/rate-limiter.js'
import { getRedis } from './_lib/redis.js'

const RATE_LIMIT = { prefix: 'rate:mcp', perIp: MCP_RATE_LIMIT_PER_IP, global: MCP_RATE_LIMIT_GLOBAL }
const KNOWN_TOOLS = new Set(['scan_url', 'fix_priorities', 'llms_txt_draft'])

async function scan(origin: string, ip: string, args: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(`${origin}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify({ url: args.url, locale: args.locale === 'zh-TW' ? 'zh-TW' : 'en' }),
    signal: AbortSignal.timeout(40_000),
  })
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
  if (!res.ok) throw new Error(typeof data.error === 'string' ? data.error : `scan failed (${res.status})`)
  return data
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }
  if (req.method === 'GET') {
    // Human/agent-readable discovery; protocol traffic is POST JSON-RPC.
    res.status(200).json({
      name: 'seo-checkup-aiviz',
      description: 'Free AI visibility (AEO/GEO) checker for e-commerce stores, as an MCP server.',
      transport: 'streamable-http',
      tools: MCP_TOOLS.map((t) => t.name),
      docs: 'https://github.com/Pin-Han/aiviz',
    })
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json(rpcError(null, -32600, 'method not allowed'))
    return
  }

  const rpc = (req.body ?? {}) as JsonRpcRequest
  const id = rpc.id ?? null

  // Notifications carry no id and expect no body.
  if (typeof rpc.method === 'string' && rpc.method.startsWith('notifications/')) {
    res.status(202).end()
    return
  }

  switch (rpc.method) {
    case 'initialize': {
      const requested = rpc.params?.protocolVersion
      res.status(200).json(
        rpcResult(id, {
          protocolVersion: typeof requested === 'string' ? requested : '2025-03-26',
          capabilities: { tools: {} },
          serverInfo: { name: 'seo-checkup-aiviz', version: '1.0.0' },
        }),
      )
      return
    }
    case 'ping':
      res.status(200).json(rpcResult(id, {}))
      return
    case 'tools/list':
      res.status(200).json(rpcResult(id, { tools: MCP_TOOLS }))
      return
    case 'tools/call': {
      const name = rpc.params?.name
      const args = (rpc.params?.arguments ?? {}) as Record<string, unknown>
      if (typeof name !== 'string' || typeof args.url !== 'string' || !args.url.trim()) {
        res.status(200).json(rpcResult(id, toolText('Missing required argument: url', true)))
        return
      }
      if (!KNOWN_TOOLS.has(name)) {
        res.status(200).json(rpcError(id, -32602, `unknown tool: ${name}`))
        return
      }
      const ip = getClientIp(req)
      const limit = await checkRateLimit(ip, RATE_LIMIT)
      if (!limit.allowed) {
        res.status(200).json(rpcResult(id, toolText('Daily free MCP limit reached. Try again tomorrow, or use https://aiviz-ten.vercel.app', true)))
        return
      }
      // Aggregate usage counter for the daily standup (GET /api/metrics).
      // Best-effort: a metrics failure must never break the tool call.
      const redis = getRedis()
      if (redis) {
        await recordMcpToolCall(redis as unknown as MetricsStore, name).catch(() => {})
      }
      try {
        if (name === 'llms_txt_draft') {
          res.status(200).json(rpcResult(id, toolText(llmsTxtDraft(args.url, args.name as string, args.description as string))))
          return
        }
        const proto = (req.headers['x-forwarded-proto'] as string) ?? 'https'
        const origin = `${proto}://${req.headers.host}`
        const data = await scan(origin, ip, args)
        res.status(200).json(rpcResult(id, toolText(name === 'scan_url' ? summarizeScan(data) : fixPriorities(data))))
      } catch (error) {
        res.status(200).json(rpcResult(id, toolText(error instanceof Error ? error.message : 'tool failed', true)))
      }
      return
    }
    default:
      res.status(200).json(rpcError(id, -32601, `method not found: ${String(rpc.method)}`))
  }
}
