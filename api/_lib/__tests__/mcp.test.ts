import { describe, expect, it } from 'vitest'
import { MCP_TOOLS, fixPriorities, llmsTxtDraft, summarizeScan } from '../mcp.js'

const scan = {
  url: 'https://example.com/products/widget',
  platform: 'shopify',
  pageType: 'product',
  score: { total: 80 },
  rules: [
    { id: 'robots-txt-ai', status: 'pass', score: 10, message: 'ok', fix: null, code: null },
    { id: 'llms-txt', status: 'warn', score: 0, message: 'missing', fix: 'add llms.txt', code: null },
    { id: 'product-schema', status: 'fail', score: 0, message: 'no schema', fix: 'add JSON-LD', code: '{}' },
  ],
}

describe('MCP tools', () => {
  it('exposes three tools with url required', () => {
    expect(MCP_TOOLS.map((t) => t.name)).toEqual(['scan_url', 'fix_priorities', 'llms_txt_draft'])
    for (const tool of MCP_TOOLS) expect(tool.inputSchema.required).toContain('url')
  })

  it('summarizes issues and passed checks', () => {
    const parsed = JSON.parse(summarizeScan(scan))
    expect(parsed.issues.map((i: { id: string }) => i.id)).toEqual(['llms-txt', 'product-schema'])
    expect(parsed.passed).toEqual(['robots-txt-ai'])
  })

  it('orders failures before warnings', () => {
    const text = fixPriorities(scan)
    expect(text.indexOf('product-schema')).toBeLessThan(text.indexOf('llms-txt'))
  })

  it('drafts llms.txt with policy links', () => {
    const draft = llmsTxtDraft('example.com', 'Example Store')
    expect(draft).toContain('# Example Store')
    expect(draft).toContain('https://example.com/policies/shipping-policy')
  })
})
