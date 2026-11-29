import { describe, it, expect } from 'vitest'
import { QUESTIONS, QUESTION_IDS, marketName, questionLanguage, questionText } from '../questions.js'

describe('questions', () => {
  it('has the seven policy questions, each tied to a policy page', () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual([
      'ship_cost', 'ship_time', 'ship_intl', 'return_window', 'return_opened', 'payment', 'contact',
    ])
    expect(QUESTIONS.every((q) => q.policy && q.keywords.length > 0)).toBe(true)
    expect(QUESTION_IDS.has('contact')).toBe(true)
    expect(QUESTION_IDS.has('product_price')).toBe(false)
  })

  it('writes every question in both languages', () => {
    for (const q of QUESTIONS) {
      expect(questionText(q.id, 'en', 'X')).not.toBe(q.id)
      expect(questionText(q.id, 'zh-TW', 'X')).not.toBe(q.id)
    }
  })

  it('fills in the market', () => {
    expect(questionText('ship_cost', 'zh-TW', '台灣')).toContain('寄到台灣')
    expect(questionText('ship_cost', 'en', 'United States')).toContain('to United States')
  })

  it('asks Chinese stores in zh-TW and everyone else in English', () => {
    expect(questionLanguage('zh-TW')).toBe('zh-TW')
    expect(questionLanguage('zh-CN')).toBe('zh-TW')
    expect(questionLanguage('ja')).toBe('en')
    expect(questionLanguage(undefined)).toBe('en')
  })

  it('names the market in the store language', () => {
    expect(marketName('US', 'en')).toBe('United States')
    expect(marketName('TW', 'zh-TW')).toBe('台灣')
    expect(marketName(undefined, 'zh-TW')).toBe('台灣')
    expect(marketName(undefined, 'en')).toBe('my country')
  })
})
