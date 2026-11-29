import { describe, it, expect } from 'vitest'
import { translateRuleResults } from '../rule-i18n.js'
import type { ScoredRuleResult } from '../scorer.js'

const robotsWarn: ScoredRuleResult = {
  id: 'robots-txt-ai',
  name: 'AI 爬蟲存取',
  category: 'accessibility',
  score: 10,
  maxScore: 20,
  status: 'warn',
  message: '部分 AI 爬蟲被封鎖：GPTBot, CCBot',
  fix: '建議開放這些 AI 爬蟲：GPTBot, CCBot',
  code: null,
  collapsed: false,
}

describe('translateRuleResults robots-txt-ai', () => {
  it('fills the bot list into the en warn message and fix', () => {
    const [r] = translateRuleResults([robotsWarn], 'en')
    expect(r.message).toContain('GPTBot, CCBot')
    expect(r.message).not.toContain('{0}')
    expect(r.fix).toContain('GPTBot, CCBot')
    expect(r.fix).not.toContain('{0}')
  })

  it('leaves zh results untouched', () => {
    expect(translateRuleResults([robotsWarn], 'zh-TW')[0].message).toBe(robotsWarn.message)
  })
})
