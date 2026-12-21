import type { JsonLdProduct, Rule } from '../../../shared/types.js'

function hasReview(jsonLd: JsonLdProduct): boolean {
  const review = jsonLd.review
  if (Array.isArray(review)) return review.length > 0
  return review !== null && typeof review === 'object' && Object.keys(review).length > 0
}

const AGGREGATE_RATING_CODE = `"aggregateRating": {\n  "@type": "AggregateRating",\n  "ratingValue": "4.5",\n  "bestRating": "5",\n  "reviewCount": "89"\n}`

const REVIEW_CODE = `"review": [{\n  "@type": "Review",\n  "author": { "@type": "Person", "name": "Jane" },\n  "reviewRating": { "@type": "Rating", "ratingValue": "5" },\n  "reviewBody": "Great quality, fast shipping."\n}]`

export const aggregateRatingRule: Rule = {
  id: 'aggregate-rating',
  name: '商品評價資料',
  description: '檢查 Product schema 中是否有 aggregateRating 與 review 評價資料，並驗證評分值是否在合理範圍內',
  category: 'basic',
  maxScore: 10,

  check(pageData) {
    const jsonLd = pageData.jsonLd
    if (!jsonLd) {
      return {
        score: 0,
        status: 'fail',
        message: '無 Product schema，無法檢查評價資訊',
        fix: '請先加入 Product schema（見 product-schema 規則）',
      }
    }

    const rating = jsonLd.aggregateRating
    const hasRating = Boolean(rating && rating.ratingValue !== undefined)
    const reviewPresent = hasReview(jsonLd)

    if (!hasRating && !reviewPresent) {
      return {
        score: 0,
        status: 'fail',
        message: '未偵測到 aggregateRating 與 review，AI 無法判斷商品口碑',
        fix: '在 Product schema 中加入 aggregateRating 與 review',
        code: `${AGGREGATE_RATING_CODE},\n${REVIEW_CODE}`,
      }
    }

    if (!hasRating) {
      return {
        score: 5,
        status: 'warn',
        message: '有 review 但未偵測到 aggregateRating，AI 缺少彙總評分可判斷商品口碑',
        fix: '在 Product schema 中加入 aggregateRating',
        code: AGGREGATE_RATING_CODE,
      }
    }

    // hasRating implies rating is present; narrow for TypeScript
    const presentRating = rating!

    // Validate ratingValue is within range
    const value = Number(presentRating.ratingValue)
    const best = Number(presentRating.bestRating ?? 5)
    const worst = Number(presentRating.worstRating ?? 1)

    if (!isNaN(value) && !isNaN(best) && value > best) {
      return {
        score: 5,
        status: 'warn',
        message: `評分值超出範圍：ratingValue (${presentRating.ratingValue}) 大於 bestRating (${best})。Google 及 AI 搜尋引擎可能忽略此評價資料`,
        fix: `修正 ratingValue 使其不超過 bestRating，或將 bestRating 調整為正確的最高分（例如 ${Math.ceil(value)}）`,
        code: `"aggregateRating": {\n  "@type": "AggregateRating",\n  "ratingValue": "${Math.min(value, best)}",\n  "bestRating": "${best}",\n  "reviewCount": "${presentRating.reviewCount ?? '0'}"\n}`,
      }
    }

    if (!isNaN(value) && !isNaN(worst) && value < worst) {
      return {
        score: 5,
        status: 'warn',
        message: `評分值低於最低分：ratingValue (${presentRating.ratingValue}) 小於 worstRating (${worst})`,
        fix: `修正 ratingValue 使其不低於 worstRating (${worst})`,
      }
    }

    if (!reviewPresent) {
      return {
        score: 5,
        status: 'warn',
        message: `有 aggregateRating（${presentRating.ratingValue} 分，${presentRating.reviewCount ?? '?'} 則評論）但未偵測到 review：缺少個別評論內容會降低評分資料的權重，AI 與搜尋引擎較難驗證口碑`,
        fix: '在 Product schema 中加入 review（個別評論），讓 aggregateRating 有評論內容佐證',
        code: REVIEW_CODE,
      }
    }

    return {
      score: 10,
      status: 'pass',
      message: `商品評價資料完整（${presentRating.ratingValue} 分，${presentRating.reviewCount ?? '?'} 則評論，含 review）`,
    }
  },
}
