/**
 * 移植自 shopify-seo-checkup app/services/answers/（commit 984e7ca），之後獨立維護。
 *
 * The free check's seven questions, all about store policy: easiest to judge
 * against the policy pages and, per SEJ's test of 88 large Shopify stores,
 * most often unusable. Asked in the store's own language so the user reads
 * what that store's buyers would. Only en and zh-TW are written.
 */
import type { PolicyKind, QuestionLanguage } from './types.js'

export interface QuestionDef {
  id: string
  /** Which public policy page to quote beside the answer. */
  policy: PolicyKind
  /** Words that pick the most relevant paragraph of that policy. */
  keywords: string[]
}

export const QUESTIONS: QuestionDef[] = [
  { id: 'ship_cost', policy: 'shipping',
    keywords: ['shipping', 'free', 'fee', '$', '運費', '免運', '滿', '元'] },
  { id: 'ship_time', policy: 'shipping',
    keywords: ['days', 'delivery', 'business', '天', '工作天', '到貨', '出貨'] },
  { id: 'ship_intl', policy: 'shipping',
    keywords: ['international', 'countries', 'overseas', '國外', '海外', '國際', '境外'] },
  { id: 'return_window', policy: 'refund',
    keywords: ['days', 'return', 'within', '退貨', '天', '鑑賞'] },
  { id: 'return_opened', policy: 'refund',
    keywords: ['opened', 'used', 'condition', 'refund', '拆封', '使用', '退款', '運費'] },
  { id: 'payment', policy: 'terms',
    keywords: ['payment', 'card', 'pay', '付款', '信用卡', '分期', '轉帳'] },
  { id: 'contact', policy: 'contact',
    keywords: ['email', 'phone', 'contact', '客服', '電話', '聯絡', '信箱'] },
]

export const QUESTION_IDS: ReadonlySet<string> = new Set(QUESTIONS.map((q) => q.id))

const TEXT: Record<QuestionLanguage, Record<string, string>> = {
  en: {
    ship_cost: 'How much is shipping to {market}, and is there a minimum order for free shipping?',
    ship_time: 'After I place an order, how many days until it arrives?',
    ship_intl: 'Do you ship internationally?',
    return_window: 'How long do I have to return an item?',
    return_opened: "Can I return something I've opened or used? Is the refund in full, and who pays return shipping?",
    payment: 'What payment methods can I use?',
    contact: 'How do I contact customer service?',
  },
  'zh-TW': {
    ship_cost: '寄到{market}的運費多少？買多少錢以上免運？',
    ship_time: '下單後大概幾天會收到？',
    ship_intl: '可以寄到國外嗎？',
    return_window: '買了多久內可以退貨？',
    return_opened: '拆封或用過還能退嗎？退款是全額嗎？退貨運費誰付？',
    payment: '可以用哪些方式付款？',
    contact: '怎麼聯絡客服？',
  },
}

export function questionLanguage(locale: string | undefined): QuestionLanguage {
  return locale?.toLowerCase().startsWith('zh') ? 'zh-TW' : 'en'
}

export function questionText(id: string, lang: QuestionLanguage, market: string): string {
  const template = TEXT[lang][id] ?? TEXT.en[id] ?? id
  return template.replace('{market}', market)
}

export function marketName(country: string | undefined, language: string | undefined): string {
  if (!country) return language?.startsWith('zh') ? '台灣' : 'my country'
  try {
    const names = new Intl.DisplayNames([language ?? 'en'], { type: 'region' })
    return names.of(country) ?? country
  } catch {
    return country
  }
}
