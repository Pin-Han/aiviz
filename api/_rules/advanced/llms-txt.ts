import type { Rule } from '../../../shared/types.js'

export const llmsTxtRule: Rule = {
  id: 'llms-txt',
  name: 'llms.txt 檔案',
  description: '看網站根目錄的 llms.txt 寫了什麼（Shopify 商店預設就有；Google 已表示忽略此檔，不必另外買工具加）',
  category: 'advanced',
  maxScore: 10,

  check() {
    // This rule returns a default "fail" result.
    // The analyze.ts endpoint does an async fetch to {origin}/llms.txt
    // and overrides this result if the file exists.
    return {
      score: 0,
      status: 'fail',
      message: '未偵測到 llms.txt。Shopify 商店預設就有這個檔；沒有也不代表 AI 找不到你，Google 已表示忽略此檔',
      fix: '先不用急著加。真正影響 AI 回答的是運費、退貨、付款這些答案寫得清不清楚；想寫得更清楚可用下方草稿參考',
      code: `# llms.txt - AI Crawler Guide\n# See https://llmstxt.org for details\n\n# Site: Your Store Name\n# Description: Brief description of your store\n\n## Products\n- /products/ - Browse all products`,
    }
  },
}
