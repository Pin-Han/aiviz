import { describe, it, expect } from 'vitest'
import { bestExcerpt, looksUnanswered, reportsContradiction } from '../judge.js'

describe('looksUnanswered', () => {
  it('spots common refusals in English and Chinese', () => {
    expect(looksUnanswered("I don't have that information right now.")).toBe(true)
    expect(looksUnanswered('Delivery time is not specified in the store policy.')).toBe(true)
    expect(looksUnanswered('目前沒有提供相關的到貨時間資訊。')).toBe(true)
    expect(looksUnanswered('建議您直接聯絡客服確認。')).toBe(true)
  })

  it('leaves real answers alone', () => {
    expect(looksUnanswered('Shipping is free on orders over $50.')).toBe(false)
    expect(looksUnanswered('滿 1,000 元免運，未滿收 80 元。')).toBe(false)
  })
})

describe('reportsContradiction', () => {
  it('detects the AI pointing out conflicting store data', () => {
    expect(reportsContradiction('運送設定與政策頁的說明互相矛盾。')).toBe(true)
    expect(reportsContradiction('The shipping zones conflict with the policy page.')).toBe(true)
    expect(reportsContradiction('We ship to 30 countries.')).toBe(false)
  })
})

describe('bestExcerpt', () => {
  const policy = [
    'Thank you for shopping with us. We value every customer and their trust.',
    'Orders over $50 ship free within the US. Below that, a flat fee of $5 applies.',
    'Returns are accepted within 30 days of delivery when items are unused.',
  ].join('\n\n')

  it('picks the paragraph with the most keyword hits', () => {
    expect(bestExcerpt(policy, ['free', 'fee', '$'])).toContain('ship free')
  })

  it('returns null when keywords are given and none appear', () => {
    expect(bestExcerpt(policy, ['international', 'overseas'])).toBeNull()
  })

  it('centres a long paragraph on the first keyword', () => {
    const long = `${'Intro words. '.repeat(60)}International orders are not accepted at this time. ${'More text. '.repeat(60)}`
    const excerpt = bestExcerpt(long, ['international'], 120)!
    expect(excerpt.startsWith('…')).toBe(true)
    expect(excerpt).toContain('International orders')
    expect(excerpt.length).toBeLessThanOrEqual(122)
  })
})
