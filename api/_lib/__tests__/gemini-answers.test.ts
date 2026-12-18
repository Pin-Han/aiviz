import { describe, expect, it } from 'vitest'
import { buildPrompt, parseGeminiResponse, parseRows } from '../gemini-answers.js'

const questions = [
  { id: 'ship_cost', text: 'How much is shipping?' },
  { id: 'payment', text: 'What payment methods?' },
]

describe('buildPrompt', () => {
  it('asks all seven policy questions about the host', () => {
    const { prompt, questions: qs } = buildPrompt('example.com', 'en')
    expect(qs).toHaveLength(7)
    expect(prompt).toContain('example.com')
    expect(prompt).toContain('## ship_cost')
    expect(prompt).toContain('## contact')
  })
})

describe('parseRows', () => {
  it('splits ## sections into rows', () => {
    const rows = parseRows('## ship_cost\nFree over $50.\n\n## payment\nCards and PayPal.', questions)
    expect(rows).toEqual([
      { questionId: 'ship_cost', question: 'How much is shipping?', answer: 'Free over $50.' },
      { questionId: 'payment', question: 'What payment methods?', answer: 'Cards and PayPal.' },
    ])
  })

  it('keeps unstructured answers as one row', () => {
    const rows = parseRows('Shipping is free. Cards accepted.', questions)
    expect(rows).toHaveLength(1)
    expect(rows[0].questionId).toBe('all')
  })
})

describe('parseGeminiResponse', () => {
  it('extracts text, deduped sources and search suggestions', () => {
    const result = parseGeminiResponse(
      {
        candidates: [{
          content: { parts: [{ text: '## ship_cost\nFree over $50.' }] },
          groundingMetadata: {
            groundingChunks: [
              { web: { uri: 'https://example.com/policies/shipping', title: 'Shipping' } },
              { web: { uri: 'https://example.com/policies/shipping', title: 'Shipping' } },
            ],
            webSearchQueries: ['example.com shipping policy'],
            searchEntryPoint: { renderedContent: '<div>suggestions</div>' },
          },
        }],
      },
      'example.com',
      'gemini-3.5-flash-lite',
      questions,
      '2026-12-18T00:00:00.000Z',
    )
    expect(result?.rows[0].answer).toBe('Free over $50.')
    expect(result?.sources).toHaveLength(1)
    expect(result?.searchSuggestionsHtml).toBe('<div>suggestions</div>')
    expect(result?.searchQueries).toEqual(['example.com shipping policy'])
  })

  it('returns null without answer text', () => {
    expect(parseGeminiResponse({}, 'example.com', 'm', questions, 't')).toBeNull()
  })
})
