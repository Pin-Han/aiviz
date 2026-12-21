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

const aggregateWarnNoReview: ScoredRuleResult = {
  id: 'aggregate-rating',
  name: '商品評價資料',
  category: 'basic',
  score: 5,
  maxScore: 10,
  status: 'warn',
  message: '有 aggregateRating（4.5 分，10 則評論）但未偵測到 review：缺少個別評論內容會降低評分資料的權重，AI 與搜尋引擎較難驗證口碑',
  fix: '在 Product schema 中加入 review（個別評論），讓 aggregateRating 有評論內容佐證',
  code: null,
  collapsed: false,
}

const aggregateFailBoth: ScoredRuleResult = {
  ...aggregateWarnNoReview,
  score: 0,
  status: 'fail',
  message: '未偵測到 aggregateRating 與 review，AI 無法判斷商品口碑',
  fix: '在 Product schema 中加入 aggregateRating 與 review',
}

describe('translateRuleResults aggregate-rating', () => {
  it('translates the missing-review warn and fix to en', () => {
    const [r] = translateRuleResults([aggregateWarnNoReview], 'en')
    expect(r.message).toContain('no review detected')
    expect(r.message).toContain('less weight')
    expect(r.message).toContain('4.5')
    expect(r.message).not.toContain('{0}')
    expect(r.fix).toContain('review entries')
  })

  it('translates the both-missing fail naming aggregateRating and review', () => {
    const [r] = translateRuleResults([aggregateFailBoth], 'en')
    expect(r.message).toContain('aggregateRating')
    expect(r.message).toContain('review')
    expect(r.fix).toContain('aggregateRating and review')
  })
})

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
