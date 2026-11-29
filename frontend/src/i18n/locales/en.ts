const en: Record<string, string> = {
  // ── Landing ──────────────────────────────────────────
  'landing.title.line1': 'Your product — ',
  'landing.title.line2': 'Can AI find it?',
  'landing.subtitle': 'Enter a store or product page URL and see in 60 seconds whether AI search can find and understand your products.\nShopify stores also see how AI answers their customers',
  'landing.feature1.title': 'Structured Data Scoring',
  'landing.feature1.desc': 'Scan schema.org markup completeness with 8 check rules',
  'landing.feature2.title': 'AI Shopping Assistant Test',
  'landing.feature2.desc': "Ask your Shopify store's AI assistant shopper questions and see how it answers shipping, returns and payment",
  'landing.feature3.title': 'One-Click Fix Suggestions',
  'landing.feature3.desc': 'Generate copy-paste JSON-LD code snippets',
  'landing.footer': 'OPEN SOURCE \u00B7 ZERO COST \u00B7 PRIVACY FIRST',

  // ── URL Input ────────────────────────────────────────
  'input.placeholder': 'Enter a store or product page URL, e.g. yourstore.com',
  'input.submit': 'Analyze',
  'input.remaining': 'TODAY REMAINING: {remaining}/3',

  // ── Analysis Progress ────────────────────────────────
  'progress.title': 'Scanning',
  'progress.subtitle': 'SCANNING IN PROGRESS',
  'progress.step.crawling.label': 'Crawling page',
  'progress.step.crawling.desc': 'Fetching page HTML...',
  'progress.step.parsing.label': 'Parsing structured data',
  'progress.step.parsing.desc': 'Parsing JSON-LD & Open Graph...',
  'progress.step.analyzing.label': 'AI readability analysis',
  'progress.step.analyzing.desc': 'Analyzing readability...',

  // ── Error ────────────────────────────────────────────
  'error.title': 'Analysis Failed',
  'error.retry': 'RETRY',
  'error.network': 'Network error. Please check your connection and try again.',

  // ── Report ───────────────────────────────────────────
  'report.rescan': 'Check again',

  // ── Visibility / Details ─────────────────────────────
  'visibility.title': 'Can AI see your content?',
  'visibility.verdict.visible': 'Yes, it can',
  'visibility.verdict.partial': 'Partly',
  'visibility.verdict.blocked': 'No, it can\'t',
  'visibility.sub.visible': 'AI crawlers can get in and read your product content.',
  'visibility.sub.partial': 'AI can see only part of it. The blockers are marked below.',
  'visibility.sub.blocked': 'AI can\'t read your product content yet. Fix the items marked below first.',
  'visibility.crawlers': 'AI crawlers',
  'visibility.content': 'Page content',
  'visibility.analyzed': 'Analyzed: {page}',
  'visibility.inputWasNotProduct': '(the page you entered isn\'t a product page)',
  'visibility.found': 'Found {policies} policy pages and {products} product pages',
  'visibility.foundProductsOnly': 'Found {products} product pages',
  'visibility.showPages': 'Show',
  'visibility.hidePages': 'Hide',
  'details.title': 'All checks',
  'details.total': 'Total score {score} / {max}',
  'details.show': 'Show',
  'details.hide': 'Hide',
  'report.verdict.excellent.text': 'Your product performs excellently in AI search',
  'report.verdict.excellent.sub': 'AI search engines can fully understand and may recommend your product',
  'report.verdict.good.text': 'AI can find your product, but there\'s room for improvement',
  'report.verdict.good.sub': 'After fixing the issues below, the chance of AI recommendation will increase significantly',
  'report.verdict.fair.text': 'AI search engines may not recommend your product',
  'report.verdict.fair.sub': 'Your product information is insufficient for AI search engines to trust and recommend',
  'report.verdict.poor.text': 'This page is nearly invisible to AI search engines',
  'report.verdict.poor.sub': 'AI crawlers cannot obtain meaningful product information — optimization is urgently needed',

  // ── Page Type Warning ────────────────────────────────
  'pageType.tryProduct': 'Try a product URL',
  'pageType.example': '{domain}/products/product-name or {domain}/shop/product-name',

  // ── Dynamic Render Warning ───────────────────────────
  'dynamic.title': 'This page uses dynamic rendering (JavaScript SPA)',
  'dynamic.desc': 'AI crawlers (GPTBot, PerplexityBot) may not be able to read your product information.',
  'dynamic.marketplace': 'Marketplace product pages are controlled by the platform. Consider building an independent product website.',
  'dynamic.comingSoon': 'COMING SOON: AI Brand Monitoring',
  'dynamic.recommended': 'Recommended',
  'dynamic.fix1': '1. Use SSR to ensure AI crawlers can read your content',
  'dynamic.fix2': '2. Embed JSON-LD in HTML instead of injecting via JavaScript',

  // ── Score Card ───────────────────────────────────────
  'score.excellent': 'Excellent',
  'score.good': 'Good',
  'score.fair': 'Fair',
  'score.poor': 'Poor',
  'score.pts': '{total}/{max} pts',

  // ── Category Labels ──────────────────────────────────
  'category.accessibility': 'AI Crawler Access',
  'category.basic': 'Structured Data',
  'category.basic.full': 'Structured Data',
  'category.advanced': 'Advanced',
  'category.accessibility.tag': 'Crawler access',
  'category.basic.tag': 'Structured data',
  'category.advanced.tag': 'Advanced',

  // ── Radar Chart ──────────────────────────────────────
  'radar.title': 'Score Distribution',
  'radar.accessibility': 'AI Crawler Access',
  'radar.basic': 'Structured Data',
  'radar.advanced': 'Advanced',
  'radar.score': 'Score',

  // ── Narrative Report ─────────────────────────────────
  'narrative.title': 'Your product\'s journey in AI search',
  'narrative.layer1.title': 'Can AI crawlers access your page?',
  'narrative.layer1.subtitle': 'Crawler access',
  'narrative.layer2.title': 'Can AI understand what you\'re selling?',
  'narrative.layer2.subtitle': 'Structured data',
  'narrative.layer3.title': 'Is your page optimized for AI?',
  'narrative.layer3.subtitle': 'Advanced optimization',
  'narrative.access.good': 'AI crawlers can access your page normally',
  'narrative.access.warn': 'Mostly accessible, but with minor issues: {issues}',
  'narrative.access.bad': 'AI crawler access is blocked: {issues}',
  'narrative.understand.good': 'AI can fully understand what product you\'re selling',
  'narrative.understand.warn': 'AI can partially understand, but missing: {issues}',
  'narrative.understand.bad': 'AI cannot effectively understand your product information',
  'narrative.recommend.good': 'Your page has all advanced AI optimization items in place',
  'narrative.recommend.warn': 'Some advanced optimization items are not yet complete',
  'narrative.recommend.bad': 'Advanced AI optimization items are not configured yet',
  'narrative.collapsed': ' checks unavailable without Product Schema (will unlock once added)',

  // ── Rule List ────────────────────────────────────────
  'rules.collapsed.count': '{count} more checks unavailable without Product Schema',
  'rules.collapsed.unlock': 'Will unlock once Product Schema is added',
  'rules.fix': 'Fix',
  'rules.copy': 'Copy',
  'rules.copied': 'Copied',

  // ── Search Simulation ────────────────────────────────
  'search.title': 'AI Search Simulation',
  'search.desc': 'Based on structured data quality, simulate the likelihood of your product being recommended in AI search',
  'search.disclaimer': 'This is a simulated analysis based on structured data, not real-time search results. Actual rankings are affected by brand awareness, user behavior, AI algorithms, and other factors.',
  'search.wouldRecommend': 'Likely to be recommended',
  'search.wouldNotRecommend': 'Unlikely to be recommended',
  'search.keywords': 'Keyword Visibility',
  'search.visibility.high': 'High',
  'search.visibility.medium': 'Med',
  'search.visibility.low': 'Low',
  'search.visibility.none': 'None',

  // ── AI Readability ───────────────────────────────────
  'aiReadability.unavailable': 'AI readability assessment unavailable',
  'aiReadability.title': 'AI Readability Assessment',
  'aiReadability.tag': 'AI analysis',
  'aiReadability.citation': 'Chance AI cites you',
  'aiReadability.strengths': 'Strengths',
  'aiReadability.weaknesses': 'Weaknesses',

  // ── AI Suggestions ───────────────────────────────────
  'suggestions.allPass': 'Excellent performance — no fixes needed',
  'suggestions.title': 'Help AI understand you: what to fix',
  'suggestions.priorityFixes': 'Fix first',
  'suggestions.showCode': '\u25BC Show fix code',
  'suggestions.hideCode': '\u25B2 Hide code',
  'suggestions.schemaUnlock': 'Add Product Schema to unlock {count} improvements',
  'suggestions.ptsPotential': '+{pts} pts',

  // ── Fix Suggestions ──────────────────────────────────
  'fix.allPass': 'All checks passed',
  'fix.allPassTag': 'All checks passed',
  'fix.title': 'Priority Fixes',
  'fix.tag': 'Sorted by impact',
  'fix.schemaUnlock': 'Add Product Schema to unlock {count} improvements',
  'fix.includes': 'Includes: {names}',

  // ── Share ────────────────────────────────────────────
  'share.copied': 'Copied',
  'share.button': 'Share',
  'share.prompt': 'Copy this link to share the report:',

  // ── CTA ──────────────────────────────────────────────
  'cta.title': 'Want to track your AI visibility over time?',
  'cta.desc': 'Automated scans and change alerts — AI monitoring is in development. Leave your email for early access. Shopify stores can already test how AI answers their customers with SEO Checkup.',
  'cta.button': 'Get early access',
  'cta.consulting': 'Or inquire about SEO / AEO / GEO consulting \u2192',

  // ── Shopify CTA ─────────────────────────────────────
  'shopify.cta.detected': 'This store runs on Shopify. Install SEO Checkup to see how AI answers your customers: shipping, returns, payment and product questions tested in a shopper’s voice, with where to fill the gaps.',
  'shopify.cta.button': 'Install Free on Shopify',
  'shopify.cta.generic': 'Running a Shopify store? The free SEO Checkup app tests how AI answers your customers.',

  // ── Landing (About link) ─────────────────────────────
  'landing.learnMore': 'Learn more about AIViz',

  // ── About Page ───────────────────────────────────────
  'about.back': 'Back to Home',
  'about.hero.title': 'Help AI search engines find your products',
  'about.hero.subtitle': 'AIViz is a free AI visibility health checker designed for e-commerce sellers.',

  'about.what.title': 'What is this?',
  'about.what.desc': 'Google has Rich Results Test to check if your page meets Google Search structured data standards. But AI search engines (ChatGPT, Perplexity, Gemini) understand your products differently. AIViz was built for this — in 60 seconds, find out if AI can discover your product.',

  'about.who.title': 'Who is it for?',
  'about.who.shopify': 'Shopify store owners',
  'about.who.cyberbiz': 'CYBERBIZ / 91APP store owners',
  'about.who.woo': 'WooCommerce / self-hosted stores',
  'about.who.marketer': 'E-commerce marketers & SEO consultants',

  'about.how.title': 'How does it work?',
  'about.how.step1.title': 'Crawl the page',
  'about.how.step1.desc': 'Fetch product page HTML, parse JSON-LD, Open Graph, and Meta Tags',
  'about.how.step2.title': '3-layer scoring',
  'about.how.step2.desc': 'AI crawler access (30 pts) + Structured data (80 pts) + Advanced optimization (20 pts)',
  'about.how.step3.title': 'AI simulation',
  'about.how.step3.desc': 'Use Gemini AI to simulate search engine recommendation logic and assess your product\'s chances',
  'about.how.step4.title': 'AI shopping assistant test (Shopify)',
  'about.how.step4.desc': "Through Shopify's AI shopping assistant interface, ask your store shipping, returns and payment questions in a shopper's voice, and compare the answers with your own policy text",

  'about.shopify.title': 'On Shopify? See how AI answers your customers',
  'about.shopify.desc': "Install the free SEO Checkup app. It asks your store's AI shopping assistant shipping, returns, payment and product questions in a shopper's voice, lists answers that are incomplete or contradictory, and shows where to fix them.",
  'about.shopify.button': 'Install Free on Shopify',

  'about.roadmap.title': 'Roadmap',
  'about.roadmap.item1': 'AI Brand Monitoring — track how often your brand is mentioned in AI search',
  'about.roadmap.item2': 'Competitor Analysis — compare your AI visibility against competitors',
  'about.roadmap.item3': 'Scheduled Scans — automatic periodic checks with change notifications',

  'about.contact.title': 'Get in Touch',
  'about.contact.desc': 'Have questions about SEO / AEO / GEO, or interested in working together? Drop us an email.',

  'about.opensource': 'This project is open source on GitHub',

  // ── AI Answer Check (/ai-answers) ───────────────────
  'aiAnswers.starting': 'Reading the store and its policies…',
  'aiAnswers.progress': 'Asking the AI shopping assistant {done} / {total}',
  'aiAnswers.summary.store': 'Store',
  'aiAnswers.summary.language': 'Asked in',
  'aiAnswers.language.en': 'English',
  'aiAnswers.language.zh-TW': 'Traditional Chinese',
  'aiAnswers.summary.unanswered': 'AI may not have answered {count} of {total} questions',
  'aiAnswers.summary.allAnswered': 'AI answered all {total} questions',
  'aiAnswers.summary.judgeYourself': "We don't judge right or wrong. Compare each answer with your policy text and decide whether it says what you want shoppers to hear.",
  'aiAnswers.summary.cached': 'Checked {days} days ago',
  'aiAnswers.summary.cachedToday': 'Checked earlier today',
  'aiAnswers.card.asked': 'A shopper asks:',
  'aiAnswers.card.answer': "The AI assistant's answer",
  'aiAnswers.card.source': 'What your policy says',
  'aiAnswers.card.viewPolicy': 'View policy',
  'aiAnswers.card.pending': 'Waiting for the answer…',
  'aiAnswers.card.flag.maybe_unanswered': 'AI may not have answered this',
  'aiAnswers.card.flag.contradiction': "AI says the store's information contradicts itself",
  'aiAnswers.card.gap.unreadable': "Couldn't read this policy page",
  'aiAnswers.card.gap.not_covered': "The policy doesn't mention this",
  'aiAnswers.card.unavailable': "The AI assistant can't answer this right now",
  'aiAnswers.card.error': "This question didn't go through",
  'aiAnswers.card.retry': 'Retry',
  'aiAnswers.cta.title': 'Monitor what AI tells your shoppers, every day',
  'aiAnswers.cta.desc': 'When your policies or the AI’s answers change, SEO Checkup tells you and shows what to fill in.',
  'aiAnswers.cta.button': 'Install SEO Checkup for daily monitoring',
  'aiAnswers.unsupported.password_protected': "This store is password protected, so AI can't read it either. Check again after launch.",
  'aiAnswers.unsupported.no_ask': "This store hasn't turned on the AI shopping assistant, so AI agents can't ask it directly yet.",
  'aiAnswers.unsupported.not_shopify': "This doesn't look like a Shopify store, so its AI shopping assistant can't be checked yet.",
  'aiAnswers.unsupported.unreachable': "We couldn't reach this store. Please try again later.",
  'aiAnswers.error.invalid_url': "That doesn't look like a store URL. Try something like yourstore.com",
  'aiAnswers.error.rate_limited': "You've used today's checks. Come back tomorrow.",
  'aiAnswers.error.storage_unavailable': 'The AI answer check is temporarily unavailable. Please try again later.',
  'aiAnswers.error.generic': 'Connection failed. Please try again later.',
  'aiAnswers.section.title': 'What does AI tell your customers?',
  'aiAnswers.section.desc': "We asked this store's AI shopping assistant a few shipping, returns and payment questions in a shopper's voice. Here are its answers, beside your own policy text.",
  'aiAnswers.section.sharedNote': 'AI assistant answers are only shown to the person who ran the check.',
  'aiAnswers.section.sharedButton': "See this store's AI answers",
  'discovery.title': 'Pages we found',
  'discovery.substituted': "The page you entered isn't a product page, so we analyzed this one instead:",
  'discovery.policies': 'Store policies',
  'discovery.policy.shipping': 'Shipping policy',
  'discovery.policy.refund': 'Refund policy',
  'discovery.policy.terms': 'Terms of service',
  'discovery.policy.contact': 'Contact information',
  'discovery.found': 'Found',
  'discovery.missing': 'Not found',
  'discovery.products': 'Likely product pages',
  'discovery.noProducts': 'No product pages found',
  'discovery.current': 'Currently analyzed',
  'discovery.analyzeThis': 'Analyze this page',

  // ── Page Titles (SEO) ───────────────────────────────
  'meta.title.home': 'AIViz — AI Visibility Checker',
  'meta.title.about': 'About AIViz — AI Visibility Checker',
  'meta.title.report': 'AI Visibility Report for {url} — AIViz',
}

export default en
