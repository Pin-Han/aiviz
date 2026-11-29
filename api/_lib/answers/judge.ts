/**
 * 移植自 shopify-seo-checkup app/services/answers/（commit 984e7ca），之後獨立維護。
 *
 * The only judgements made automatically. Whether an answer is right is the
 * user's call: we show it beside the store's own words.
 */

/**
 * Ask returns an answer even when the store has no information. These
 * phrases mark the common refusals; a hit is shown as "may not have
 * answered", never as wrong.
 */
const UNANSWERED = [
  /don['’]t have (?:that |this |specific |enough )?information/i,
  /(?:isn['’]t|is not|wasn['’]t) (?:specified|mentioned|available|listed)/i,
  /not able to (?:find|confirm)/i,
  /unable to (?:find|confirm|provide)/i,
  /(?:please |I recommend )?contact (?:the store|customer (?:service|support))/i,
  /沒有(?:提供|相關|找到|說明|列出)/,
  /未(?:有)?(?:說明|列出|載明)/,
  /資訊(?:未|不足)/,
  /無法(?:確認|提供|回答|找到)/,
  /(?:建議|請)(?:您)?(?:直接)?(?:聯絡|聯繫|洽詢)/,
]

const CONTRADICTION = [
  /互相矛盾|相互矛盾|前後矛盾|互相衝突|不一致/,
  /contradict|conflicting|inconsistent|conflicts with|conflict with/i,
]

export function looksUnanswered(answer: string): boolean {
  return UNANSWERED.some((re) => re.test(answer))
}

/** The AI reported that the store's own sources disagree. */
export function reportsContradiction(answer: string): boolean {
  return CONTRADICTION.some((re) => re.test(answer))
}

/**
 * The paragraph of a policy most relevant to a question, picked by keyword
 * hits. Null when keywords are given and none appear: the policy does not
 * cover the question, and saying so is the finding.
 */
export function bestExcerpt(text: string, keywords: string[], max = 360): string | null {
  const paragraphs = text
    .split(/\n{2,}|\r\n\r\n|(?<=[。.!?])\s{2,}/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 20)
  if (paragraphs.length === 0) return text.replace(/\s+/g, ' ').trim().slice(0, max)

  let best = paragraphs[0]
  let bestScore = -1
  for (const p of paragraphs) {
    const lower = p.toLowerCase()
    const score = keywords.reduce((s, k) => s + (lower.includes(k.toLowerCase()) ? 1 : 0), 0)
    if (score > bestScore) {
      best = p
      bestScore = score
    }
  }
  if (keywords.length > 0 && bestScore === 0) return null
  if (best.length <= max) return best

  // Long unbroken policies would otherwise show their opening, far from the
  // matching sentence. Centre the window on the first keyword instead.
  const lower = best.toLowerCase()
  const hits = keywords.map((k) => lower.indexOf(k.toLowerCase())).filter((i) => i >= 0)
  const at = hits.length > 0 ? Math.min(...hits) : 0
  const start = Math.max(0, at - Math.floor(max / 3))
  const end = Math.min(best.length, start + max)
  return `${start > 0 ? '…' : ''}${best.slice(start, end)}${end < best.length ? '…' : ''}`
}
