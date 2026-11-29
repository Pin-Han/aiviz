/**
 * "Can AI see your content?" — the report's headline, from the two checks
 * that decide it: whether AI crawlers may fetch the page (robots.txt) and
 * whether the product content is in the HTML without running JavaScript.
 * Structured data helps AI understand a page, but does not decide whether
 * it can be seen, so it is left out on purpose.
 */

export type Visibility = 'visible' | 'partial' | 'blocked'

export const VISIBILITY_RULE_IDS = { crawlers: 'robots-txt-ai', content: 'js-rendering' } as const

export function visibilityOf(rules: Array<{ id: string; status: 'pass' | 'warn' | 'fail' }>): Visibility {
  const statuses = [VISIBILITY_RULE_IDS.crawlers, VISIBILITY_RULE_IDS.content]
    .map((id) => rules.find((r) => r.id === id)?.status)
  if (statuses.includes('fail')) return 'blocked'
  if (statuses.includes('warn')) return 'partial'
  return 'visible'
}
