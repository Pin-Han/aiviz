/**
 * 移植自 shopify-seo-checkup app/services/answers/（commit 984e7ca），之後獨立維護。
 *
 * Client for a store's UCP endpoint (`https://{host}/api/ucp/mcp`) using
 * Shopify's Ask MCP (`ask_business`). Anonymous tier: no credentials, rate
 * limited per store and per IP — which is why runs are cached for 7 days.
 * Docs: https://shopify.dev/docs/agents/ask
 *
 * Every request names an agent profile; ours is the static file
 * frontend/public/ucp/agent-profile.json.
 */
import { fetchPage } from './fetch-page.js'
import type { Unsupported } from './types.js'

const DEFAULT_SITE_URL = 'https://ai-vision-check-pink.vercel.app'
const ASK_TIMEOUT_MS = 25_000
const UCP_TIMEOUT_MS = 6_000

export function agentProfileUrl(): string {
  if (process.env.UCP_AGENT_PROFILE_URL) return process.env.UCP_AGENT_PROFILE_URL
  const base = (process.env.PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '')
  return `${base}/ucp/agent-profile.json`
}

/**
 * Whether the store offers Ask at all. A password-protected storefront and a
 * store without UCP both say so here, before seven questions fail.
 */
export async function checkAskSupport(host: string): Promise<Unsupported | null> {
  try {
    const page = await fetchPage(
      `https://${host}/.well-known/ucp`,
      { headers: { Accept: 'application/json' } },
      UCP_TIMEOUT_MS,
    )
    if (page.finalUrl.pathname.replace(/\/$/, '') === '/password') return 'password_protected'
    if (page.status === 404) return 'no_ask'
    if (page.status < 200 || page.status >= 300) return 'unreachable'
    return page.text.includes('dev.ucp.common.ask') ? null : 'no_ask'
  } catch {
    return 'unreachable'
  }
}

export type AskResult =
  | { ok: true; answer: string; unavailable: boolean }
  | { ok: false; error: string }

export async function askBusiness(
  host: string,
  query: string,
  context: Record<string, string | undefined>,
): Promise<AskResult> {
  const cleanContext = Object.fromEntries(
    Object.entries(context).filter(([, v]) => typeof v === 'string' && v),
  )
  const body = {
    jsonrpc: '2.0',
    method: 'tools/call',
    id: 1,
    params: {
      name: 'ask_business',
      arguments: {
        meta: { 'ucp-agent': { profile: agentProfileUrl() } },
        ask: { query, context: cleanContext },
      },
    },
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ASK_TIMEOUT_MS)
  try {
    const res = await fetch(`https://${host}/api/ucp/mcp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
      redirect: 'error',
    })
    if (!res.ok) return { ok: false, error: `http_${res.status}` }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = await res.json().catch(() => null)
    if (!payload) return { ok: false, error: 'not_json' }
    if (payload.error) {
      return { ok: false, error: String(payload.error.message ?? payload.error.code ?? 'rpc_error').slice(0, 120) }
    }
    const structured = payload.result?.structuredContent ?? {}
    const answer: string =
      structured.answer?.plain ??
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (payload.result?.content ?? []).map((c: any) => c?.text ?? '').join('\n')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const unavailable = (structured.messages ?? []).some((m: any) => m?.code === 'ask_unavailable')
    if (!answer?.trim()) return { ok: false, error: 'empty_answer' }
    return { ok: true, answer: answer.trim(), unavailable }
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error && error.name === 'AbortError' ? 'timeout' : 'network',
    }
  } finally {
    clearTimeout(timer)
  }
}
