const zhTW: Record<string, string> = {
  // ── Landing ──────────────────────────────────────────
  'landing.title.line1': '你的商品，',
  'landing.title.line2': 'AI 搜得到嗎？',
  'landing.subtitle': '輸入商店或商品頁網址，60 秒看懂 AI 能不能找到、看懂你的商品\nShopify 店家還能看到 AI 怎麼回答你的顧客',
  'landing.feature1.title': '結構化資料評分',
  'landing.feature1.desc': '掃描 schema.org 標記完整度，8 項檢查規則',
  'landing.feature2.title': 'AI 購物助理實測',
  'landing.feature2.desc': '用買家的口吻問你的 Shopify 商店，看 AI 怎麼回答運費、退貨、付款問題',
  'landing.feature3.title': '一鍵修復建議',
  'landing.feature3.desc': '產出可直接複製的 JSON-LD 程式碼片段',
  'landing.footer': '免費 \u00B7 由 Shopify SEO Checkup 開發者製作',
  'landing.brandTagline': '免費 AI 可見度檢查',
  'footer.dev': '由 Patrick Lin 製作，Shopify app SEO Checkup 的開發者。',
  'footer.privacy': '我們只抓取你提交的公開頁面，並保存報告供你以連結分享；結果僅供參考，不保證 AI 曝光。',

  // ── URL Input ────────────────────────────────────────
  'input.placeholder': '輸入商店或商品頁網址，例如 yourstore.com',
  'input.submit': '分析',
  'input.remaining': 'TODAY REMAINING: {remaining}/3',

  // ── Analysis Progress ────────────────────────────────
  'progress.title': '正在掃描中',
  'progress.subtitle': 'SCANNING IN PROGRESS',
  'progress.step.crawling.label': '爬取頁面中',
  'progress.step.crawling.desc': 'Fetching page HTML...',
  'progress.step.parsing.label': '解析結構化資料',
  'progress.step.parsing.desc': 'Parsing JSON-LD & Open Graph...',
  'progress.step.analyzing.label': 'AI 可讀性評估中',
  'progress.step.analyzing.desc': 'Analyzing readability...',

  // ── Error ────────────────────────────────────────────
  'error.title': '分析失敗',
  'error.retry': 'RETRY',
  'error.network': '網路連線錯誤，請檢查網路後再試',

  // ── Report ───────────────────────────────────────────
  'report.rescan': '重新檢查',

  // ── Visibility / Details ─────────────────────────────
  'visibility.title': 'AI 看得到你的內容嗎？',
  'visibility.verdict.visible': '看得到',
  'visibility.verdict.partial': '部分看不到',
  'visibility.verdict.blocked': '看不到',
  'visibility.sub.visible': 'AI 爬蟲沒被 robots.txt 擋住，頁面文字不用 JavaScript 就讀得到。',
  'visibility.sub.partial': '有些 AI 爬蟲被擋，或只讀得到部分內容。',
  'visibility.sub.blocked': 'AI 目前讀不到這個頁面的內容，請先處理下面標出的項目。',
  'visibility.crawlers': 'AI 爬蟲',
  'visibility.content': '頁面內容',
  'visibility.analyzed': '分析的是 {page}',
  'visibility.inputWasNotProduct': '（你輸入的不是商品頁）',
  'visibility.found': '找到 {policies} 個政策頁、{products} 個商品頁',
  'visibility.foundProductsOnly': '找到 {products} 個商品頁',
  'visibility.showPages': '查看',
  'visibility.hidePages': '收起',
  'details.title': '詳細檢查項目',
  'details.total': '總分 {score} / {max}',
  'details.show': '展開',
  'details.hide': '收起',

  // ── Page Type Warning ────────────────────────────────
  'pageType.tryProduct': '請改試商品網址',
  'pageType.example': '{domain}/products/商品名稱 or {domain}/shop/商品名稱',

  // ── Dynamic Render Warning ───────────────────────────
  'dynamic.title': '此頁面使用動態渲染（JavaScript SPA）',
  'dynamic.desc': 'AI 爬蟲（GPTBot、PerplexityBot）可能無法讀取你的商品資訊。',
  'dynamic.marketplace': '平台商品頁面由平台控制渲染方式，建議考慮建立獨立商品網站。',
  'dynamic.comingSoon': '即將推出：AI 品牌監測',
  'dynamic.recommended': '建議做法',
  'dynamic.fix1': '1. 採用 SSR 確保 AI 爬蟲能讀取內容',
  'dynamic.fix2': '2. 在 HTML 中內嵌 JSON-LD，不依賴 JS 動態插入',

  // ── Category Labels ──────────────────────────────────
  'category.accessibility': 'AI 爬蟲可及性',
  'category.basic.full': '結構化資料',
  'category.advanced': '進階優化',
  'category.accessibility.tag': '爬蟲存取',
  'category.basic.tag': '結構化資料',
  'category.advanced.tag': '進階優化',

  // ── Narrative Report ─────────────────────────────────
  'narrative.layer1.title': 'AI 爬蟲進得來嗎？',
  'narrative.layer1.subtitle': '爬蟲存取',
  'narrative.layer2.title': 'AI 看得懂你在賣什麼嗎？',
  'narrative.layer2.subtitle': '結構化資料',
  'narrative.layer3.title': '你的頁面有為 AI 優化嗎？',
  'narrative.layer3.subtitle': '進階優化',
  'narrative.access.good': 'AI 爬蟲可以正常存取你的頁面',
  'narrative.access.warn': '大致可存取，但有小問題：{issues}',
  'narrative.access.bad': 'AI 爬蟲存取受阻：{issues}',
  'narrative.understand.good': 'AI 能充分理解你在賣什麼商品',
  'narrative.understand.warn': 'AI 能部分理解，但缺少：{issues}',
  'narrative.understand.bad': 'AI 無法有效理解你的商品資訊',
  'narrative.recommend.good': '你的頁面已具備完整的 AI 優化項目',
  'narrative.recommend.warn': '部分進階優化項目尚未完成',
  'narrative.recommend.bad': '進階 AI 優化項目尚未設置',
  'narrative.collapsed': '項因缺少 Product Schema 而無法檢查（加入後自動解鎖）',

  // ── Rule List ────────────────────────────────────────
  'rules.collapsed.count': '另有 {count} 項因缺少 Product Schema 而無法檢查',
  'rules.collapsed.unlock': '加入 Product Schema 後自動解鎖',
  'rules.fix': '修正',
  'rules.copy': '複製',
  'rules.copied': '已複製',

  // ── Search Simulation ────────────────────────────────
  'search.title': 'AI 搜尋模擬',
  'search.desc': '根據頁面結構化資料品質，模擬你的商品在 AI 搜尋中被推薦的可能性',
  'search.disclaimer': '以下為基於結構化資料的模擬分析，非即時搜尋結果。實際排名受品牌知名度、用戶行為、AI 演算法等多重因素影響。',
  'search.wouldRecommend': '可能被推薦',
  'search.wouldNotRecommend': '不太可能被推薦',
  'search.keywords': '關鍵字可見度',
  'search.visibility.high': '高',
  'search.visibility.medium': '中',
  'search.visibility.low': '低',
  'search.visibility.none': '無',

  // ── AI Readability ───────────────────────────────────
  'aiReadability.unavailable': 'AI 可讀性評估暫時無法使用',
  'aiReadability.title': 'AI 可讀性評估',
  'aiReadability.citation': '被 AI 引用的可能性',
  'aiReadability.strengths': '優點',
  'aiReadability.weaknesses': '待改善',

  // ── AI Suggestions ───────────────────────────────────
  'suggestions.allPass': '表現優異，目前無需修正',
  'suggestions.title': '讓 AI 更容易看懂：該修哪裡',
  'suggestions.priorityFixes': '優先修正',
  'suggestions.showCode': '\u25BC 查看修正程式碼',
  'suggestions.hideCode': '\u25B2 隱藏程式碼',
  'suggestions.schemaUnlock': '加入 Product Schema 後可解鎖 {count} 項改善',
  'suggestions.ptsPotential': '+{pts} 分',

  // ── Fix Suggestions ──────────────────────────────────
  'fix.allPass': '所有項目都通過了',
  'fix.allPassTag': '全部通過',
  'fix.title': '優先修正建議',
  'fix.tag': '依影響程度排序',
  'fix.schemaUnlock': '加入 Product Schema 後可解鎖 {count} 項改善',
  'fix.includes': '包含：{names}',

  // ── Share ────────────────────────────────────────────
  'share.copied': '已複製',
  'share.button': '分享',
  'share.prompt': '複製此連結分享報告：',

  // ── CTA ──────────────────────────────────────────────
  'cta.title': '想持續追蹤你的 AI 可見度？',
  'cta.desc': '自動定期掃描、變化通知 — AI 監控功能開發中，留下 email 搶先體驗。Shopify 店家可以先用 SEO Checkup 實測 AI 怎麼回答你的顧客。',
  'cta.button': '搶先體驗',
  'cta.consulting': '或洽詢 SEO / AEO / GEO 顧問服務 \u2192',
  'cta.install.title.issues': '發現 {count} 個問題 — 在你的商店裡修好它們',
  'cta.install.desc.issues': 'SEO Checkup 檢查 AI 如何回答你的顧客，指出要修的商店內容，修好後可重新提問驗證。',
  'cta.install.title.clean': '狀況不錯 — 持續保持',
  'cta.install.desc.clean': '商品目錄一變，AI 回答就可能跟著變。SEO Checkup 每週複查，標出答錯或不完整的回答。',
  'cta.install.button': '免費安裝 SEO Checkup',

  // ── Pro waitlist (paid-intent experiment) ────────────
  'proWaitlist.title': '每週監控＋AI 回答改變時提醒 — US$19/月。加入候補名單',
  'proWaitlist.desc': 'Pro 還沒上線，我們先確認大家有沒有興趣。如果每週自動複查、回答有變化時通知你聽起來實用，留下 email，上線時我們會告訴你。現在不會收費。',
  'proWaitlist.emailLabel': 'Email 地址',
  'proWaitlist.placeholder': 'you@yourstore.com',
  'proWaitlist.button': '加入候補名單',
  'proWaitlist.sending': '加入中…',
  'proWaitlist.joined': '加入成功，謝謝！Pro 準備好時會寄信通知你。',
  'proWaitlist.already': '你已經在名單上了，謝謝！Pro 準備好時會寄信通知你。',
  'proWaitlist.error': '送出失敗，請確認 email 後再試一次。',
  'proWaitlist.privacy': '只用來通知 Pro 上線，不寄廣告、不外流。',

  'audit.title': 'AI Store Audit by Patrick — US$29 beta，48 小時報告',
  'audit.desc': '這份掃描是自動產生的。如果你想請真人幫忙看，我會親自檢查 AI 助理怎麼介紹你的商店、產品看起來有沒有資格被選中，48 小時內寄一份簡短報告，列出最值得先做的 3 件修復，依優先序排好。首批 10 家店。保留名額免費——現在不收款，我會先用 email 跟你確認細節。',
  'audit.button': '保留我的稽核名額',
  'audit.note': '不需要提供商店後台權限。我是 Patrick，SEO Checkup 的開發者，稽核由我親自做，所以名額有限。保留名額不會收取任何費用。',
  'audit.emailSubject': 'AUDIT — 保留我的 AI Store Audit 名額（{host}）',
  'audit.emailBody': 'Patrick 你好，\n\nAUDIT — 我想保留 AI Store Audit 的 beta 名額（US$29，48 小時報告）。\n\n商店：{host}\n\n我最想知道的是：\n\n謝謝！',

  // ── Landing (About link) ─────────────────────────────
  'landing.learnMore': '了解更多關於 AIViz',

  // ── About Page ───────────────────────────────────────
  'about.back': '返回首頁',
  'about.hero.title': '讓 AI 搜尋引擎找到你的商品',
  'about.hero.subtitle': 'AIViz 是一款免費的 AI 可見度健檢工具，專為電商賣家設計。',

  'about.what.title': '這是什麼？',
  'about.what.desc': 'Google 有 Rich Results Test，讓你檢查網頁是否符合 Google 搜尋的結構化資料標準。但 AI 搜尋引擎（ChatGPT、Perplexity、Gemini）用不同的方式理解你的商品。AIViz 就是為此而生 — 60 秒內告訴你 AI 搜得到你的商品嗎。',

  'about.who.title': '誰適合用？',
  'about.who.shopify': 'Shopify 店家',
  'about.who.cyberbiz': 'CYBERBIZ / 91APP 店家',
  'about.who.woo': 'WooCommerce / 自架站',
  'about.who.marketer': '電商行銷人員與 SEO 顧問',

  'about.how.title': '怎麼運作？',
  'about.how.step1.title': '爬取頁面',
  'about.how.step1.desc': '抓取商品頁的 HTML，解析 JSON-LD、Open Graph、Meta Tags',
  'about.how.step2.title': '三層評分',
  'about.how.step2.desc': 'AI 爬蟲可及性（30 分）+ 結構化資料（80 分）+ 進階優化（20 分）',
  'about.how.step3.title': 'AI 模擬分析',
  'about.how.step3.desc': '用 Gemini AI 模擬搜尋引擎的推薦邏輯，評估你的商品被推薦的機率',
  'about.how.step4.title': 'AI 購物助理實測（Shopify）',
  'about.how.step4.desc': '透過 Shopify 的 AI 購物助理介面，用買家的口吻問你的商店運費、退貨、付款問題，把 AI 的回答和你的政策原文並排比對',

  'about.shopify.title': 'Shopify 店家？看 AI 怎麼回答你的顧客',
  'about.shopify.desc': '安裝免費的 SEO Checkup，它會用買家的口吻問你商店的 AI 購物助理運費、退貨、付款和商品問題，列出答不完整或互相矛盾的地方，並告訴你該去哪裡修。',
  'about.shopify.button': 'Install Free on Shopify',

  'about.roadmap.title': '未來計畫',
  'about.roadmap.item1': 'AI 品牌監測 — 追蹤你的品牌在 AI 搜尋中的提及率',
  'about.roadmap.item2': '競品分析 — 比較你和競爭對手的 AI 可見度差異',
  'about.roadmap.item3': '定期掃描報告 — 自動排程檢查，變化時通知你',

  'about.contact.title': '聯絡我們',
  'about.contact.desc': '有任何 SEO / AEO / GEO 相關問題，或想合作，歡迎來信。',

  'about.opensource': '本專案開源於 GitHub',

  // ── AI Answer Check (/ai-answers) ───────────────────
  'aiAnswers.starting': '正在讀取商店與政策頁…',
  'aiAnswers.progress': '正在詢問 AI 購物助理 {done} / {total}',
  'aiAnswers.summary.store': '商店',
  'aiAnswers.summary.language': '提問語言',
  'aiAnswers.language.en': 'English',
  'aiAnswers.language.zh-TW': '繁體中文',
  'aiAnswers.summary.unanswered': '{total} 題中有 {count} 題，AI 可能沒有回答',
  'aiAnswers.summary.allAnswered': '{total} 題 AI 都有給出回答',
  'aiAnswers.summary.judgeYourself': '我們不判斷對錯。請對照每題的政策原文，確認 AI 說的是不是你想讓買家知道的。',
  'aiAnswers.summary.cached': '這是 {days} 天前的檢查結果',
  'aiAnswers.summary.cachedToday': '這是今天稍早的檢查結果',
  'aiAnswers.card.asked': '買家問：',
  'aiAnswers.card.answer': 'AI 購物助理的回答',
  'aiAnswers.card.source': '商店政策怎麼寫',
  'aiAnswers.card.viewPolicy': '查看政策',
  'aiAnswers.card.pending': '等待回答中…',
  'aiAnswers.card.flag.maybe_unanswered': 'AI 可能沒有回答這題',
  'aiAnswers.card.flag.contradiction': 'AI 指出商店的資料前後不一致',
  'aiAnswers.card.gap.unreadable': '讀不到這個政策頁',
  'aiAnswers.card.gap.not_covered': '政策頁沒有提到這件事',
  'aiAnswers.card.unavailable': 'AI 購物助理目前回答不了這題',
  'aiAnswers.card.error': '這題沒有問成功',
  'aiAnswers.card.retry': '重試',
  'aiAnswers.cta.title': '想看完整的檢查和修正方式？',
  'aiAnswers.cta.desc': 'SEO Checkup 會再加問 3 題商品問題，列出 AI 答不完整或互相矛盾的地方，並告訴你該去哪裡修。每日自動監控即將推出。',
  'aiAnswers.cta.button': '免費安裝 SEO Checkup',
  'aiAnswers.unsupported.password_protected': '這家店設有密碼保護，AI 也讀不到內容。開店之後再來檢查。',
  'aiAnswers.unsupported.no_ask': '這家店還沒有開啟 AI 購物助理功能，AI 代理目前無法直接詢問這家店。',
  'aiAnswers.unsupported.not_shopify': '這家店看起來不是 Shopify 商店，目前無法檢查 AI 購物助理。',
  'aiAnswers.unsupported.unreachable': '暫時連不上這家店，請稍後再試。',
  'aiAnswers.error.invalid_url': '網址格式看起來不對，請輸入商店網址，例如 yourstore.com',
  'aiAnswers.error.rate_limited': '今天的檢查次數用完了，明天再來。',
  'aiAnswers.error.storage_unavailable': 'AI 回答檢查暫時無法使用，請稍後再試。',
  'aiAnswers.error.generic': '連線失敗，請稍後再試。',
  'aiAnswers.section.title': 'AI 怎麼回答你的顧客？',
  'aiAnswers.section.desc': '我們用買家的口吻問了這家店的 AI 購物助理幾個運費、退貨、付款問題。下面是它的回答，旁邊是你的政策原文。',
  'aiAnswers.section.sharedNote': 'AI 購物助理的回答只有檢查的人看得到。',
  'aiAnswers.section.sharedButton': '看這家店的 AI 回答',
  'discovery.policies': '商店政策',
  'discovery.policy.shipping': '運送政策',
  'discovery.policy.refund': '退貨政策',
  'discovery.policy.terms': '服務條款',
  'discovery.policy.contact': '聯絡資訊',
  'discovery.found': '找到',
  'discovery.missing': '沒找到',
  'discovery.products': '疑似商品頁',
  'discovery.noProducts': '沒有找到商品頁',
  'discovery.current': '目前分析的頁面',
  'discovery.analyzeThis': '改分析這頁',

  // ── Page Titles (SEO) ───────────────────────────────
  'meta.title.home': 'SEO Checkup — 免費 AI 可見度檢查（Shopify 商家）',
  'meta.title.about': '關於 — SEO Checkup 免費 AI 可見度檢查',
  'meta.title.report': '{url} 的 AI 可見度報告 — SEO Checkup',
}

export default zhTW
