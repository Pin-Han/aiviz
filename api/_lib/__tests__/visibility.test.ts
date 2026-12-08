import { describe, it, expect } from 'vitest'
import { visibilityOf } from '../../../shared/visibility.js'

const rule = (id: string, status: 'pass' | 'warn' | 'fail') => ({ id, status })

describe('visibilityOf', () => {
  it('is visible when crawlers and content both pass', () => {
    expect(visibilityOf([rule('robots-txt-ai', 'pass'), rule('js-rendering', 'pass'), rule('product-schema', 'fail')])).toBe('visible')
  })

  it('is partial when either check warns', () => {
    expect(visibilityOf([rule('robots-txt-ai', 'warn'), rule('js-rendering', 'pass')])).toBe('partial')
    expect(visibilityOf([rule('robots-txt-ai', 'pass'), rule('js-rendering', 'warn')])).toBe('partial')
  })

  it('is blocked when either check fails, even if the other warns', () => {
    expect(visibilityOf([rule('robots-txt-ai', 'fail'), rule('js-rendering', 'pass')])).toBe('blocked')
    expect(visibilityOf([rule('robots-txt-ai', 'warn'), rule('js-rendering', 'fail')])).toBe('blocked')
  })

  it('ignores SEO-structure rules and treats missing checks as not blocking', () => {
    expect(visibilityOf([rule('meta-description', 'fail'), rule('image-alt', 'fail')])).toBe('visible')
    expect(visibilityOf([])).toBe('visible')
  })
})
