const en: Record<string, string> = {
  // ── Landing ──────────────────────────────────────────
  'landing.title.line1': 'Your product — ',
  'landing.title.line2': 'Can AI find it?',
  'landing.subtitle': 'See in 60 seconds whether AI can find and understand your products.\nShopify stores also see how AI answers their customers.',
  'landing.feature1.title': 'Structured Data Scoring',
  'landing.feature1.desc': 'Scan schema.org markup completeness with 8 check rules',
  'landing.feature2.title': 'AI Shopping Assistant Test',
  'landing.feature2.desc': "Ask your Shopify store's AI assistant shopper questions and see how it answers shipping, returns and payment",
  'landing.feature3.title': 'One-Click Fix Suggestions',
  'landing.feature3.desc': 'Generate copy-paste JSON-LD code snippets',
  'landing.footer': 'FREE \u00B7 BY THE MAKER OF SEO CHECKUP ON SHOPIFY',
  'landing.brandTagline': 'Free AI Visibility Checker',
  'footer.dev': 'By Patrick Lin, developer of SEO Checkup on Shopify.',
  'footer.privacy': 'We only fetch the public page you submit and save the report so you can share it by link. Results are indicative, not a guarantee of AI placement.',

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
  'visibility.sub.visible': 'AI crawlers aren\'t blocked by robots.txt, and the page text is readable without JavaScript.',
  'visibility.sub.partial': 'Some AI crawlers are blocked, or only part of the content is readable.',
  'visibility.sub.blocked': 'AI can\'t read this page\'s content yet. Fix the items marked below first.',
  'visibility.crawlers': 'AI crawlers',
  'visibility.content': 'Page content',
  'visibility.analyzed': 'Analyzed: {page}',
  'visibility.inputWasNotProduct': '(the page you entered isn\'t a product page)',
  'visibility.found': 'Policy pages found: {policies} · Product pages: {products}',
  'visibility.foundProductsOnly': 'Product pages found: {products}',
  'visibility.showPages': 'Show',
  'visibility.hidePages': 'Hide',
  'details.title': 'All checks',
  'details.total': 'Total score {score} / {max}',
  'details.show': 'Show',
  'details.hide': 'Hide',

  // ── Page Type Warning ────────────────────────────────
  'pageType.tryProduct': 'Try a product URL',
  'pageType.example': '{domain}/products/product-name or {domain}/shop/product-name',

  // ── Dynamic Render Warning ───────────────────────────
  'dynamic.title': 'This page uses dynamic rendering (JavaScript SPA)',
  'dynamic.desc': 'AI crawlers (GPTBot, PerplexityBot) may not be able to read your product information.',
  'dynamic.marketplace': 'Marketplace product pages are controlled by the platform. Consider building an independent product website.',
  'dynamic.comingSoon': 'Coming soon: AI brand monitoring',
  'dynamic.recommended': 'Recommended',
  'dynamic.fix1': '1. Use SSR to ensure AI crawlers can read your content',
  'dynamic.fix2': '2. Embed JSON-LD in HTML instead of injecting via JavaScript',

  // ── Category Labels ──────────────────────────────────
  'category.accessibility': 'AI Crawler Access',
  'category.basic.full': 'Structured Data',
  'category.advanced': 'Advanced',
  'category.accessibility.tag': 'Crawler access',
  'category.basic.tag': 'Structured data',
  'category.advanced.tag': 'Advanced',

  // ── Narrative Report ─────────────────────────────────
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
  'aiReadability.citation': 'Chance AI cites you',
  'aiReadability.strengths': 'Strengths',
  'aiReadability.weaknesses': 'Weaknesses',

  // ── AI Suggestions ───────────────────────────────────
  'suggestions.allPass': 'Excellent performance — no fixes needed',
  'suggestions.title': 'Help AI understand you: what to fix',
  'suggestions.priorityFixes': 'What to fix first',
  'suggestions.showCode': '\u25BC Show fix code',
  'suggestions.hideCode': '\u25B2 Hide code',
  'suggestions.schemaUnlock': 'Add Product Schema to unlock {count} improvements',
  'suggestions.ptsPotential': '+{pts} pts',

  // ── Fix Suggestions ──────────────────────────────────
  'fix.allPass': 'All checks passed',
  'fix.allPassTag': 'All checks passed',
  'fix.title': 'What to fix first',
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
  'cta.install.title.issues': '{count} issues found — fix them in your store',
  'cta.install.desc.issues': 'SEO Checkup checks how AI answers your customers, points at the exact store content to fix, and lets you re-ask after fixing.',
  'cta.install.title.clean': 'Looking good — keep it that way',
  'cta.install.desc.clean': 'AI answers change as your catalog does. SEO Checkup re-checks weekly and flags wrong or incomplete answers.',
  'cta.install.button': 'Install SEO Checkup free',

  // ── Pro waitlist (paid-intent experiment) ────────────
  'proWaitlist.title': 'Weekly monitoring + alerts when AI answers change — US$19/mo. Join the waitlist',
  'proWaitlist.desc': 'Pro isn’t live yet — we’re checking interest first. If a weekly re-check with a heads-up when answers drift sounds useful, leave your email and we’ll let you know when it’s ready. No charge now.',
  'proWaitlist.emailLabel': 'Email address',
  'proWaitlist.placeholder': 'you@yourstore.com',
  'proWaitlist.button': 'Join the waitlist',
  'proWaitlist.sending': 'Joining…',
  'proWaitlist.joined': 'You’re on the list — thanks! We’ll email you when Pro is ready.',
  'proWaitlist.already': 'You’re already on the list — thanks! We’ll email you when Pro is ready.',
  'proWaitlist.error': 'That didn’t go through — please check the email and try again.',
  'proWaitlist.privacy': 'Only used to tell you when Pro launches. No spam, no sharing.',

  'audit.title': 'AI Store Audit by Patrick — US$29 beta, 48h report',
  'audit.desc': 'This scan is automated. If you’d rather have a human look, I’ll personally review how AI assistants describe your store and whether your products look eligible to be picked, then send a short report within 48 hours with the 3 fixes that matter most, in order. First batch is 10 stores. Reserving a spot is free — no payment now; I’ll confirm the details with you by email first.',
  'audit.button': 'Reserve my audit spot',
  'audit.note': 'No store access needed. I’m Patrick, the developer behind SEO Checkup — I do these myself, which is why spots are limited. Nothing is charged when you reserve.',
  'audit.emailSubject': 'AUDIT — reserve my AI Store Audit spot ({host})',
  'audit.emailBody': 'Hi Patrick,\n\nAUDIT — I’d like to reserve a beta spot for the AI Store Audit (US$29, 48h report).\n\nStore: {host}\n\nThe thing I’m most curious about: \n\nThanks!',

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
  'aiAnswers.cta.title': 'Want the full check and how to fix it?',
  'aiAnswers.cta.desc': 'SEO Checkup adds 3 product questions, lists answers that are incomplete or contradictory, and shows where to fix them. Daily monitoring is coming soon.',
  'aiAnswers.cta.button': 'Install SEO Checkup free',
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
  'meta.title.home': 'SEO Checkup — Free AI Visibility Checker for Shopify Stores',
  'meta.title.about': 'About — SEO Checkup Free AI Visibility Checker',
  'meta.title.report': 'AI Visibility Report for {url} — SEO Checkup',
}

export default en
