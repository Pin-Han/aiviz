---
title: "黑五 AI 訂單成長 6.6 倍，你的店分到多少？"
description: "Shopify 公布今年黑五網一：AI 管道的訂單是去年的 6.6 倍，Adobe 量到 AI 導流的轉換率比其他流量高 68%。但沒有人公布 AI 佔總營收多少。雙 12 前，先用 10 分鐘在 Shopify 和 GA4 裡找出你自己的 AI 流量，再檢查 AI 讀不讀得到你的商品頁。"
date: "2026-12-05"
lang: "zh-TW"
tags: ["AI 可見度", "Shopify", "GEO"]
---

12 月 1 日，Shopify 公布今年黑五網一（BFCM）的成績：全球商家賣了 181 億美元，比去年多 24%。新聞稿最後幾行是這樣寫的：

> 導向 Shopify 商店的 AI 流量是去年的 **5.8 倍**；來自 AI 管道的訂單是去年的 **6.6 倍**。

同一個週末，Adobe 量到從 AI 工具點進美國零售網站的訪客，轉換率比社群、付費搜尋等其他流量高 **68%**，去年只高 38%。到了網購星期一（Cyber Monday），差距拉到 72%。

數字很漂亮。但我讀完的第一個反應是：**6.6 倍，是從多少變成多少？**

## 沒有人公布的那個數字

我把 Shopify 的新聞稿從頭到尾看了一遍，它給了成長倍數，沒有給 AI 訂單佔總訂單的比例。Adobe 也一樣：CMSWire 的報導直接寫出來，Adobe 沒有揭露黑五當天有多少比例的造訪來自 AI。

這不是在挑毛病，倍數本來就是從小基數長起來最好看。另一家分析公司 Quantum Metric 的數據甚至相反：網購星期一前五天，AI 導流的轉換率是 3.01%，**低於**零售網站整體的 3.82%。兩家的比較基準不同（Adobe 比的是「非 AI 管道」，Quantum Metric 比的是「全部造訪」），而且 Adobe 和 Salesforce 本身就在賣 AI 相關產品。

所以比較誠實的結論是：

1. AI 導流**長得很快**，這點各家數據都一致。
2. AI 導流**還不大**，大到什麼程度，沒有人公開。
3. 點進來的人**買得比較乾脆**，大部分數據支持這一點，原因也說得通：客人在 AI 對話裡已經比較完了，點進你的頁面時，心裡多半已經選好。

第 3 點才是重點。如果比較是在 AI 的回答裡完成的，那決定客人會不會點進你店裡的，就不是你的廣告，而是 AI 回答裡有沒有你。

## 誰在送客人過來

DataDome 分析了 11 月 22 日到 30 日零售網站的流量，有兩組數字值得記下來：

**導流幾乎全是 ChatGPT。** 從 AI 助理點進零售網站的工作階段裡，ChatGPT 佔 95.3%，Gemini 3.8%，Perplexity 0.7%，Claude、Copilot 等全部加起來 0.1%。Gemini 雖然佔比小，卻是成長最快的，從 11 月第一週到黑五成長了 6.5 倍。

**幫客人結帳的是另一批代理。** AI 代理在結帳頁的請求成長了 77%。在購物車和結帳頁的 AI 代理請求裡，Meta 的 Muse 佔將近一半，Anthropic 的 Claude 佔 27%；ChatGPT 的整體請求量排第二，在結帳頁卻不到一成。

DataDome 報告裡有一句話，我覺得每個店家都該看一下：robots.txt 和爬蟲白名單管的是 AI「能不能讀你的頁面」，管不到它「能不能幫客人下單」。

對大部分台灣的 Shopify 店家來說，現階段要顧的還是前面那一層：**AI 讀不讀得到你、讀到的資料對不對**。讀不到，後面什麼都不用談。

## 10 分鐘，找出你自己的 AI 流量

別人的倍數看完了，來看你自己的數字。

**在 Shopify 後台：** 到「數據分析 → 報表」，找依參照網址（referrer）分類的工作階段報表，把日期設在 11 月 27 日到 12 月 1 日，再跟 11 月初同樣長度的期間比較。要找的來源是 `chatgpt.com`、`gemini.google.com`、`perplexity.ai`、`copilot.microsoft.com`。ChatGPT 送出的連結通常會帶 `utm_source=chatgpt.com`，所以也可以從 UTM 來源找。

**在 GA4：** 預設的流量分組會把 AI 流量混在「Referral」裡。到「管理 → 資料顯示 → 管道群組」新增一個自訂分組，加一個叫「AI」的管道，條件設成「工作階段來源」符合這個規則運算式：

```
chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai
```

記得把這個管道拖到 Referral 前面，否則會先被 Referral 吃掉。設好之後，就能直接比較 AI 管道和其他管道的轉換率，看 Adobe 說的 68% 在你的店裡成不成立。

看完通常會是兩種結果：

- **AI 流量有，而且轉換不錯**：這個管道值得顧，接下來要確保主力商品的價格、庫存、規格，AI 讀到的都是對的。
- **幾乎是零**：先別急著下結論說「我的客人不用 AI」，比較可能的原因是 AI 讀不到你，或讀到了卻沒有足夠的資料推薦你。

## 雙 12 前，檢查 AI 讀到的是什麼

雙 12 還有一週。挑你這檔活動主打的 3 個商品，每個都做這兩件事：

1. **檢查爬蟲有沒有被擋。** 有些主題、App 或 Cloudflare 的防機器人設定，會順手把 AI 搜尋爬蟲擋掉，例如 `OAI-SearchBot`（ChatGPT 搜尋用來抓取它要附上連結的頁面）和 `PerplexityBot`。它們進不來，你的商品就不會出現在回答裡。
2. **檢查結構化資料。** 價格、幣別、庫存狀態、品牌、評價。AI 做比較時看的就是這些欄位，缺一個，你就少一個被推薦的理由。如果你的活動價是用自動折扣做的，記得 AI 讀到的可能還是原價（之前寫過[這篇](/blog/holiday-sale-price-ai.zh-TW)）。

[把商品網址丟進 AIViz](https://ai-vision-check-pink.vercel.app/)，這兩件事一次就能看完：它會檢查 robots.txt 有沒有擋 AI 爬蟲（包括 `OAI-SearchBot`），也會列出機器從你頁面實際讀到的商品資料，缺什麼直接給你可以複製的修正碼。

6.6 倍是整個 Shopify 的數字。你的店分到多少，只有你的後台知道；AI 會不會把下一個客人送過來，取決於它讀到的是不是你想讓它讀到的東西。

---

*資料來源：[Shopify — BFCM 2026 成績](https://www.shopify.com/news/bfcm-data-2026)、[DataDome — AI Agents Outpaced Humans During Black Friday 2026](https://datadome.co/threat-research/ai-agents-outpaced-humans-during-black-friday-2026/)、[CMSWire — Adobe 黑五與網購星期一數據、Quantum Metric 數據](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/)、[Adobe — Holiday Shopping Report](https://business.adobe.com/resources/holiday-shopping-report.html)。*
