/**
 * "Real AI answers": ask Gemini (Google Search grounding) the same seven
 * shopper policy questions, as an API sample of what a buyer-facing AI says
 * about the store. Gemini only — no OpenAI — so cost stays inside the free
 * grounding allowance; daily rate limits in the endpoint protect it.
 *
 * Gemini's terms bar caching grounded results server-side or showing them
 * to anyone but the person who asked, and require displaying the Search
 * Suggestions unmodified. So this module never stores answers: the 7-day
 * cache lives in the asker's own browser (their history), and the response
 * carries searchSuggestionsHtml for the UI to render as-is.
 */
import type { GeminiAnswerRow, GeminiAnswersResponse, GeminiSource } from '../../shared/gemini-answers.js'
import { QUESTIONS, marketName, questionLanguage, questionText } from './answers/questions.js'

export const GEMINI_ANSWERS_MODEL = process.env.GEMINI_ANSWERS_MODEL ?? 'gemini-2.5-flash-lite'

export function buildPrompt(host: string, locale: string): { prompt: string; questions: { id: string; text: string }[] } {
  const lang = questionLanguage(locale)
  const market = marketName(undefined, lang)
  const questions = QUESTIONS.map((q) => ({ id: q.id, text: questionText(q.id, lang, market) }))
  const langInstruction = lang === 'en' ? 'Answer in English.' : '用繁體中文回答。'
  const prompt = [
    `You are answering a shopper who is considering buying from the online store ${host} (https://${host}).`,
    'Use Google Search to find what this store itself says. Answer each question below separately.',
    'If you cannot find the store\'s own information for a question, say so plainly instead of guessing.',
    langInstruction,
    '',
    'Format: one section per question, headed exactly with the question id, like:',
    '## ship_cost',
    '<your answer in 1-3 sentences>',
    '',
    ...questions.map((q) => `## ${q.id}\n${q.text}`),
  ].join('\n')
  return { prompt, questions }
}

/** Split the model's "## question_id" sections back into rows. */
export function parseRows(text: string, questions: { id: string; text: string }[]): GeminiAnswerRow[] {
  const sections = new Map<string, string>()
  const parts = text.split(/^##\s+/m).slice(1)
  for (const part of parts) {
    const newline = part.indexOf('\n')
    if (newline === -1) continue
    const id = part.slice(0, newline).trim()
    const body = part.slice(newline + 1).trim()
    if (body) sections.set(id, body)
  }
  if (sections.size === 0) {
    // Model ignored the format: keep the whole answer rather than dropping it.
    return [{ questionId: 'all', question: questions.map((q) => q.text).join(' '), answer: text.trim() }]
  }
  return questions
    .filter((q) => sections.has(q.id))
    .map((q) => ({ questionId: q.id, question: q.text, answer: sections.get(q.id)! }))
}

interface GroundingChunk { web?: { uri?: string; title?: string } }
interface GeminiApiResponse {
  candidates?: {
    content?: { parts?: { text?: string }[] }
    groundingMetadata?: {
      groundingChunks?: GroundingChunk[]
      webSearchQueries?: string[]
      searchEntryPoint?: { renderedContent?: string }
    }
  }[]
}

export function parseGeminiResponse(
  data: GeminiApiResponse,
  host: string,
  model: string,
  questions: { id: string; text: string }[],
  sampledAt: string,
): GeminiAnswersResponse | null {
  const candidate = data.candidates?.[0]
  const text = candidate?.content?.parts?.map((p) => p.text ?? '').join('').trim()
  if (!text) return null
  const meta = candidate?.groundingMetadata
  const sources: GeminiSource[] = []
  const seen = new Set<string>()
  for (const chunk of meta?.groundingChunks ?? []) {
    const uri = chunk.web?.uri
    if (!uri || seen.has(uri)) continue
    seen.add(uri)
    sources.push({ uri, title: chunk.web?.title ?? uri })
  }
  return {
    host,
    model,
    sampledAt,
    rows: parseRows(text, questions),
    sources,
    searchSuggestionsHtml: meta?.searchEntryPoint?.renderedContent ?? null,
    searchQueries: meta?.webSearchQueries ?? [],
  }
}

export async function askGemini(
  host: string,
  locale: string,
  apiKey: string,
  fetchFn: typeof fetch = fetch,
): Promise<GeminiAnswersResponse | null> {
  const model = GEMINI_ANSWERS_MODEL
  const { prompt, questions } = buildPrompt(host, locale)
  const res = await fetchFn(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: { temperature: 1 },
      }),
      signal: AbortSignal.timeout(40_000),
    },
  )
  if (!res.ok) {
    console.error('[gemini-answers] upstream', res.status, await res.text().catch(() => ''))
    return null
  }
  const data = (await res.json()) as GeminiApiResponse
  return parseGeminiResponse(data, host, model, questions, new Date().toISOString())
}
