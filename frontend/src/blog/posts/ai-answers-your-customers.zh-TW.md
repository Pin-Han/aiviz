---
title: "AI 開始替你回答顧客了，它答得出運費嗎？"
description: "Adobe：今年黑色星期五從 AI 來的訪客，轉換率比其他管道高 68%。但 Search Engine Journal 測了 88 家 Shopify 商店，沒有一家的 AI 查詢工具答得出運費。AI 購物正在從「幫你找商品」走到「替你回答顧客」，這篇整理最新研究，加上我們對一家台灣品牌的實測。"
date: "2026-11-30"
lang: "zh-TW"
tags: ["AI 購物", "Agentic Commerce", "Shopify"]
---

Search Engine Journal 的 Bill Hunt 今年八、九月做了一個很簡單的測試：用買家的口吻，去問 Shopify 提供給 AI 代理的商店政策查詢工具幾個問題。

「寄到波士頓運費多少？什麼時候會到？」88 家店，沒有一家給出可用的答案。

「下單後可以取消嗎？最晚什麼時候？」88 家裡有 2 家。

「拆過、用過的商品可以退嗎？」88 家裡有 5 家。

這些答案其實都寫在店家的政策頁上。文章裡有一句話我一直記著：這個工具在「問題聽起來像政策頁」的時候找得到答案，在「問題聽起來像買家」的時候就找不到。

問題是，會問這些問題的，從來都是買家。

## 從「幫你找」到「替你答」

先看今年的數字。

Adobe 統計美國零售網站的流量：今年黑色星期五，從 AI 聊天工具點進來的流量比去年**多了一倍**。這些訪客的轉換率比其他管道**高 68%**（去年是 38%），每次造訪帶來的營收**多 126%**。Salesforce 則預估，整個 Cyber Week 全球有 758 億美元的線上銷售會受到 AI 影響，大約是五分之一。

Shopify 在第三季法說會上說，來自 AI 的流量年增 2.6 倍，AI 帶來的訂單年增 3.3 倍。

但如果只看這些，會以為 AI 已經在替消費者買東西了。其實還沒有。Riskified 九月調查了美、英、日、墨、巴五國 5,100 位消費者：

- **80%** 在購物的某個環節用過 AI；
- 但只有 **11%** 曾經在 AI 工具裡直接完成購買；
- 願意讓 AI 不經同意就下單的，只有 **7%**；
- **43%** 希望每一筆都由自己確認。

把這兩組數字放在一起，畫面就清楚了：消費者還是會自己按下「結帳」，但在那之前的問題 —— 哪一家比較好、運費多少、幾天會到、不合適能不能退 —— 愈來愈多是先問 AI。

AI 在這個階段扮演的，不是收銀員，而是店員。

## 店員的答案從哪裡來

過去 AI 回答「這家店運費多少」，靠的是去爬你的網頁，或是讀第三方網站的資料。今年 Shopify 做了一件事：讓 AI 代理可以直接問你的商店。

Shopify 的 Agentic 通路（後台「銷售管道 → Agentic」）已經對 ChatGPT、Google AI Mode 與 Gemini、Microsoft Copilot 開放，而且符合資格的商店預設就是開啟的。在這個架構下，AI 代理想知道你的運費或退貨規定，可以透過 Shopify 的 Ask 介面直接發問，由 Shopify 那一端的模型根據你的商店資料生成回答。SEJ 測到的那個舊版政策工具，Shopify 在 11 月已經宣布被新的 Ask 介面取代。

這代表一件事：**AI 對你的商店怎麼說，第一次有了一個「官方」的版本**。而且它不在你的網站上，你看不到它說了什麼。Shopify 的文件也講得很直接：AI 給出了一個答案，不代表你的商店真的有提供這個資訊。

## 我們實際問了一家台灣店

新的 Ask 介面會不會比較好？我們挑了一家台灣的母嬰品牌，它的四個政策頁（運送、退貨、服務條款、聯絡資訊）都有上架。我們用買家的口吻問了 7 個問題：

| 買家問 | AI 的回答 |
|---|---|
| 寄到台灣的運費多少？買多少錢以上免運？ | 只確認台灣在配送範圍內，**沒有說運費和免運門檻** |
| 下單後大概幾天會收到？ | **沒有說明配送天數，無法確認** |
| 可以寄到國外嗎？ | 可以寄香港、澳門、台灣，其他地區沒有列出 |
| 買了多久內可以退貨？ | 到貨後 30 天鑑賞期，需要原狀退回 ✓ |
| 拆封或用過還能退嗎？ | 鑑賞期內、恢復原狀就可以退 ✓ |
| 可以用哪些方式付款？ | **沒有說明付款方式** |
| 怎麼聯絡客服？ | 給了客服信箱 ✓ |

退貨相關的問題答得很好，比 SEJ 測到的舊工具好很多。但買家下單前最在意的三件事 —— **多少錢運費、幾天會到、能怎麼付** —— AI 一題都答不出來。

一開始我以為是 AI 沒讀懂。打開這家店的政策頁才發現，AI 其實很誠實：

- 「運送政策」那一頁，內容是**退貨規定**。鑑賞期、退款比例寫得很仔細，但從頭到尾沒有一個字提到運費或配送天數。
- 「服務條款」是 App 的使用條款，講帳號和智慧財產，沒有提到付款方式。

運費和付款方式，大概只在結帳頁才看得到。對真人來說這沒什麼問題，走到結帳那一步自然就知道了。但 AI 不會替買家把商品放進購物車、走到結帳頁去看。它只能讀你寫下來的東西，而你沒寫。

這不是個案。很多店家的政策頁是開店時套用範本、或從舊網站複製過來的，標題和內容對不上的情況並不少見。過去這只影響少數會點進政策頁的人，現在它直接決定了 AI 怎麼回答每一個問運費的客人。

## 答不出來，比答錯更常見

前幾篇文章談過 AI 報錯價格的問題。這次的實測讓我看到另一件事：**比起答錯，AI 更常說「目前的資訊沒有說明」。**

這聽起來沒那麼嚴重，其實不然。想像一個買家在 AI 助理裡比較兩個嬰兒監視器：一家 AI 能清楚說出「免運、三天到、可以分期」，另一家 AI 回答「目前的資訊沒有說明運費」。買家不會因此特地點進第二家的網站去查，他會直接選第一家。

而且當 AI 真的講錯時，消費者會怪誰？Rithum 今年春天調查了 1,046 位美國和英國的線上購物者，58% 說 AI 推薦裡的商品資訊有錯時，他們會怪品牌或零售商，不是怪 AI。

你沒有說清楚的部分，AI 不會替你補上；它補上的部分，你要負責。

## 你現在可以做的三件事

**1. 打開你的每一個政策頁，確認標題和內容對得上，再改成「回答問題」的寫法。** 運送政策裡要真的有運費和配送天數。不要只寫「運費依地區計算」，直接寫出具體的數字和條件：「台灣本島運費 80 元，單筆滿 1,000 元免運；下單後 1 到 2 個工作天出貨，約 2 到 3 天送達；可使用信用卡、Apple Pay、ATM 轉帳。」SEJ 的結論是，AI 找得到「長得像答案」的內容。那就把答案直接寫出來。

**2. 補上 Shopify 的 Knowledge Base。** 在後台「銷售管道 → Agentic」可以為 AI 代理補充常見問題與回答。運費、到貨時間、付款方式、取消訂單規定，這幾題最值得先寫。

**3. 自己問一次。** 你很難改善一件你看不到的事。[把你的商店網址丟進 AIViz](https://ai-vision-check-pink.vercel.app/)，如果你是 Shopify 商店，報告裡的「AI 怎麼回答你的顧客？」會用買家的口吻問你的 AI 購物助理 7 個問題，把每一個回答和你的政策原文並排。哪一題 AI 可能沒有回答，一眼就看得到。想看完整的 10 題（包含商品問題）和修正方式，可以安裝免費的 [SEO Checkup](https://apps.shopify.com/seo-checkup)。

AI 已經站在你的店門口替你招呼客人了。至少確定它知道運費是多少。

---

*資料來源：[Search Engine Journal — Your Store Is "Agent-Ready" By Default, We Tested 122 Shopify Stores](https://www.searchenginejournal.com/your-store-is-agent-ready-by-default-we-tested-122-shopify-stores/591767/)（2026-10-14）、[CMSWire — Adobe Black Friday Data Shows Chatbot Shoppers Outbuy Everyone Else](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/)（引用 Adobe Analytics，2026-11-28）、[Salesforce Cyber Week 2026 預測（經 Ordoro 報導）](https://blog.ordoro.com/2026/11/19/ai-cyber-week-2026-sales/)、[Shopify 2026 Q3 法說會逐字稿](https://stockanalysis.com/stocks/shop/transcripts/725032-q3-2026/)、[Riskified — Agentic Commerce Pulse Consumer Survey](https://www.riskified.com/press/agentic-commerce-pulse-consumer-survey-november-2026/)（2026-10-27）、[Shopify — Ask 文件](https://shopify.dev/docs/agents/ask)、[Search Engine Journal — Shopify Retires Knowledge Base App, Moves AI Agent Facts To Admin](https://www.searchenginejournal.com/shopify-ai-agent-knowledge-base-admin/594551/)、[Rithum — The New Discovery Engine（經 FashionUnited 報導）](https://fashionunited.com/news/retail/when-ai-shares-incorrect-information-58-of-shoppers-blame-the-brand/2026032671432)。實測：AIViz，2026-11-30，店名匿名。*
