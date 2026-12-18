import robotsParser from 'robots-parser'
import type { Rule } from '../../../shared/types.js'

export const robotsTxtRule: Rule = {
  id: 'robots-txt-ai',
  name: 'AI 爬蟲存取權限',
  description: '檢查 robots.txt 是否封鎖 AI 搜尋引擎爬蟲',
  category: 'accessibility',
  maxScore: 10,

  check() {
    // Placeholder — overridden by analyze.ts after async robots.txt fetch
    return {
      score: 10,
      status: 'pass',
      message: '未偵測到 robots.txt 或未封鎖 AI 爬蟲',
    }
  },
}

// OAI-SearchBot is what ChatGPT search uses to fetch pages it cites and links to;
// GPTBot is OpenAI's training crawler. Blocking the former hides a store from
// ChatGPT answers even when GPTBot is allowed.
export const AI_BOTS = [
  'OAI-SearchBot',
  'GPTBot',
  'Google-Extended',
  'PerplexityBot',
  'ClaudeBot',
  'anthropic-ai',
  'CCBot',
  'Bytespider',
]

export function parseRobotsTxt(
  text: string,
  pageUrl = 'https://example.com/products/test',
): { blocked: string[]; blanketBlock: boolean } {
  let url: URL
  try {
    url = new URL(pageUrl)
  } catch {
    url = new URL('https://example.com/products/test')
  }

  // Judge the page the merchant actually asked us to scan. This catches
  // path-level blocks such as `Disallow: /products/` and honours the
  // longest-match Allow/Disallow rules instead of only `Disallow: /`.
  const robots = robotsParser(`${url.origin}/robots.txt`, text)
  const blocked = AI_BOTS.filter((bot) => robots.isDisallowed(url.href, bot) === true)

  return { blocked, blanketBlock: blocked.length === AI_BOTS.length }
}
