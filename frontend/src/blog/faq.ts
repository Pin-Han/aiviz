/**
 * Extract FAQ Q&A pairs from a rendered blog post so BlogPost can inject
 * FAQPage JSON-LD that matches the visible FAQ section exactly.
 *
 * Recognised shape (see content style guide): an <h2> whose text mentions
 * FAQ / Frequently asked questions / 常見問題, followed by one <h3> per
 * question with the answer in the siblings until the next <h3>/<h2>.
 * A bold-only paragraph ending in ?/？ is also accepted as a question.
 */
export interface FaqEntry {
  question: string
  answer: string
}

const FAQ_HEADING = /faq|frequently asked questions|常見問題/i

function clean(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

export function extractFaqFromHtml(html: string): FaqEntry[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const headings = Array.from(doc.querySelectorAll('h2'))
  const faqHeading = headings.find((h) => FAQ_HEADING.test(h.textContent ?? ''))
  if (!faqHeading) return []

  const entries: FaqEntry[] = []
  let current: { question: string; parts: string[] } | null = null
  const flush = () => {
    if (current && current.parts.length > 0) {
      entries.push({ question: current.question, answer: clean(current.parts.join(' ')) })
    }
    current = null
  }

  let el: Element | null = faqHeading.nextElementSibling
  while (el && el.tagName !== 'H2') {
    const text = clean(el.textContent ?? '')
    const strong = el.tagName === 'P' ? el.querySelector(':scope > strong:only-child') : null
    const isBoldQuestion = !!strong && clean(strong.textContent ?? '') === text && /[?？]$/.test(text)
    if (el.tagName === 'H3' || isBoldQuestion) {
      flush()
      if (text) current = { question: text, parts: [] }
    } else if (current && text) {
      current.parts.push(text)
    }
    el = el.nextElementSibling
  }
  flush()
  return entries
}

export function faqPageJsonLd(entries: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((e) => ({
      '@type': 'Question',
      name: e.question,
      acceptedAnswer: { '@type': 'Answer', text: e.answer },
    })),
  }
}
