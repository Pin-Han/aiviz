const en: Record<string, string> = {
  // ── Landing ──────────────────────────────────────────
  'landing.title.line1': 'Your product — ',
  'landing.title.line2': 'Can AI find it?',
  'landing.subtitle': 'Scan your product page in 60 seconds, check AI search engine visibility,\nand get copy-paste fix code',
  'landing.feature1.title': 'Structured Data Scoring',
  'landing.feature1.desc': 'Scan schema.org markup completeness with 8 check rules',
  'landing.feature2.title': 'AI Readability Assessment',
  'landing.feature2.desc': 'Diagnose your product data quality from an AI search engine perspective',
  'landing.feature3.title': 'One-Click Fix Suggestions',
  'landing.feature3.desc': 'Generate copy-paste JSON-LD code snippets',
  'landing.footer': 'OPEN SOURCE \u00B7 ZERO COST \u00B7 PRIVACY FIRST',

  // ── URL Input ────────────────────────────────────────
  'input.placeholder': 'Enter product page URL...',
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
  'report.tag': 'REPORT',
  'report.rescan': 'RESCAN',
  'report.verdict.excellent.text': 'Your product performs excellently in AI search',
  'report.verdict.excellent.sub': 'AI search engines can fully understand and may recommend your product',
  'report.verdict.good.text': 'AI can find your product, but there\'s room for improvement',
  'report.verdict.good.sub': 'After fixing the issues below, the chance of AI recommendation will increase significantly',
  'report.verdict.fair.text': 'AI search engines may not recommend your product',
  'report.verdict.fair.sub': 'Your product information is insufficient for AI search engines to trust and recommend',
  'report.verdict.poor.text': 'This page is nearly invisible to AI search engines',
  'report.verdict.poor.sub': 'AI crawlers cannot obtain meaningful product information — optimization is urgently needed',

  // ── Page Type Warning ────────────────────────────────
  'pageType.tryProduct': 'TRY A PRODUCT URL',
  'pageType.example': '{domain}/products/product-name or {domain}/shop/product-name',

  // ── Dynamic Render Warning ───────────────────────────
  'dynamic.title': 'This page uses dynamic rendering (JavaScript SPA)',
  'dynamic.desc': 'AI crawlers (GPTBot, PerplexityBot) may not be able to read your product information.',
  'dynamic.marketplace': 'Marketplace product pages are controlled by the platform. Consider building an independent product website.',
  'dynamic.comingSoon': 'COMING SOON: AI Brand Monitoring',
  'dynamic.recommended': 'RECOMMENDED',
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
  'category.accessibility.tag': 'CRAWLER ACCESS',
  'category.basic.tag': 'STRUCTURED DATA',
  'category.advanced.tag': 'ADVANCED',

  // ── Radar Chart ──────────────────────────────────────
  'radar.title': 'Score Distribution',
  'radar.accessibility': 'AI Crawler Access',
  'radar.basic': 'Structured Data',
  'radar.advanced': 'Advanced',
  'radar.score': 'Score',

  // ── Narrative Report ─────────────────────────────────
  'narrative.title': 'Your product\'s journey in AI search',
  'narrative.tag': '3-LAYER ANALYSIS',
  'narrative.layer1.title': 'Can AI crawlers access your page?',
  'narrative.layer1.subtitle': 'CRAWLER ACCESS',
  'narrative.layer2.title': 'Can AI understand what you\'re selling?',
  'narrative.layer2.subtitle': 'STRUCTURED DATA',
  'narrative.layer3.title': 'Is your page optimized for AI?',
  'narrative.layer3.subtitle': 'ADVANCED OPTIMIZATION',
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
  'rules.copy': 'COPY',
  'rules.copied': 'COPIED',

  // ── Search Simulation ────────────────────────────────
  'search.title': 'AI Search Simulation',
  'search.tag': 'SIMULATED',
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
  'aiReadability.unavailable': 'AI READABILITY UNAVAILABLE',
  'aiReadability.title': 'AI Readability Assessment',
  'aiReadability.tag': 'AI ANALYSIS',
  'aiReadability.citation': 'AI CITATION LIKELIHOOD',
  'aiReadability.strengths': 'STRENGTHS',
  'aiReadability.weaknesses': 'WEAKNESSES',

  // ── AI Suggestions ───────────────────────────────────
  'suggestions.allPass': 'Excellent performance — no fixes needed',
  'suggestions.title': 'AI-Suggested Fixes',
  'suggestions.tag': 'AI POWERED',
  'suggestions.priorityFixes': 'PRIORITY FIXES',
  'suggestions.showCode': '\u25BC Show fix code',
  'suggestions.hideCode': '\u25B2 Hide code',
  'suggestions.schemaUnlock': 'Add Product Schema to unlock {count} improvements',
  'suggestions.ptsPotential': '+{pts} pts potential',

  // ── Fix Suggestions ──────────────────────────────────
  'fix.allPass': 'All checks passed',
  'fix.allPassTag': 'ALL CHECKS PASSED',
  'fix.title': 'Priority Fixes',
  'fix.tag': 'BY IMPACT',
  'fix.schemaUnlock': 'Add Product Schema to unlock {count} improvements',
  'fix.includes': 'Includes: {names}',

  // ── Share ────────────────────────────────────────────
  'share.copied': 'COPIED',
  'share.button': 'SHARE',
  'share.prompt': 'Copy this link to share the report:',

  // ── CTA ──────────────────────────────────────────────
  'cta.title': 'Want to track your AI visibility over time?',
  'cta.desc': 'Automated scans, change alerts, competitor comparison — AI monitoring is coming soon. Leave your email for early access.',
  'cta.button': 'GET EARLY ACCESS',
  'cta.consulting': 'Or inquire about SEO / AEO / GEO consulting \u2192',

  // ── Shopify CTA ─────────────────────────────────────
  'shopify.cta.detected': 'This store runs on Shopify — install SEO Checkup to scan all your products at once, track progress, and get fix links.',
  'shopify.cta.button': 'Install Free on Shopify',
  'shopify.cta.generic': 'Running a Shopify store? Try our free Shopify app for full-store scanning.',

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

  'about.shopify.title': 'On Shopify? Scan your entire store',
  'about.shopify.desc': 'Install our free Shopify App to scan all your products at once, track improvement progress, and get one-click fix links. No need to enter URLs one by one.',
  'about.shopify.button': 'Install Free on Shopify',

  'about.roadmap.title': 'Roadmap',
  'about.roadmap.item1': 'AI Brand Monitoring — track how often your brand is mentioned in AI search',
  'about.roadmap.item2': 'Competitor Analysis — compare your AI visibility against competitors',
  'about.roadmap.item3': 'Scheduled Scans — automatic periodic checks with change notifications',

  'about.contact.title': 'Get in Touch',
  'about.contact.desc': 'Have questions about SEO / AEO / GEO, or interested in working together? Drop us an email.',

  'about.opensource': 'This project is open source on GitHub',

  // ── AI Answer Check (/ai-answers) ───────────────────
  'landing.nav.aiAnswers': 'AI answer check',
  'aiAnswers.back': '← Home',
  'aiAnswers.title': 'What does AI tell your shoppers?',
  'aiAnswers.subtitle': "Enter a Shopify store URL. We ask the store's AI shopping assistant 7 shipping, returns and payment questions in a shopper's voice,\nthen show each answer beside your own policy text. Free, nothing to install.",
  'aiAnswers.input.placeholder': 'Enter a Shopify store URL, e.g. yourstore.com',
  'aiAnswers.input.hint': 'We only read public pages. Only you see the results.',
  'aiAnswers.input.submit': 'Check',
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
  'aiAnswers.again': 'Check another store',
  'aiAnswers.unsupported.title': "This store can't be checked right now",
  'aiAnswers.unsupported.password_protected': "This store is password protected, so AI can't read it either. Check again after launch.",
  'aiAnswers.unsupported.no_ask': "This store hasn't turned on the AI shopping assistant, so AI agents can't ask it directly yet.",
  'aiAnswers.unsupported.not_shopify': 'Only Shopify stores are supported for now. For other platforms, try the AI visibility check on the home page.',
  'aiAnswers.unsupported.unreachable': "We couldn't reach this store. Please try again later.",
  'aiAnswers.unsupported.toVisibility': 'Try the AI visibility check',
  'aiAnswers.error.invalid_url': "That doesn't look like a store URL. Try something like yourstore.com",
  'aiAnswers.error.rate_limited': "You've used today's checks. Come back tomorrow.",
  'aiAnswers.error.generic': 'Connection failed. Please try again later.',
  'report.aiAnswers.title': "See how the AI shopping assistant answers your store's policies",
  'report.aiAnswers.desc': '7 shipping, returns and payment questions in a shopper’s voice, side by side with your policy text.',
  'report.aiAnswers.button': 'Check AI answers',
  'meta.title.aiAnswers': 'AI Answer Check — What AI tells your shoppers | AIViz',
  'meta.description.aiAnswers': "Free check of how a Shopify store's AI shopping assistant answers shipping, returns and payment questions, side by side with your policy text. Nothing to install.",

  // ── Page Titles (SEO) ───────────────────────────────
  'meta.title.home': 'AIViz — AI Visibility Checker',
  'meta.title.about': 'About AIViz — AI Visibility Checker',
  'meta.title.report': 'AI Visibility Report for {url} — AIViz',
}

export default en
