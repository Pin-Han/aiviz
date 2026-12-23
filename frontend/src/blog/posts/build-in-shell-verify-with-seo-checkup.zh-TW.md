---
title: "在 Shell 裡建、用 SEO Checkup 驗證：我們在自己測試店的實測"
description: "Shopify Shell 用即時商店資料草擬變更。我們在自有付費測試店把 MCP 檢查工具接進 Shell，跑完整個閉環：連接、掃描、草稿、核准、複檢。"
date: "2026-12-23"
lang: "zh-TW"
tags: ["Shopify Shell", "Agentic Commerce", "MCP", "AI Answers"]
---

Shopify Shell 是 shell.app 上的對話工作區。用商店帳號登入，說出你想要什麼，一組 agent 就用你的即時商店資料草擬出來：頁面、商品更新、小 app。先草稿，你點頭才上線。

快有代價。草稿也可能帶著寫錯的運費承諾，或悄悄漏掉 AI 通道上架需要的條碼。所以我們在自己的店測了一個簡單閉環：讓 Shell 建，發布前先驗證 AI 買家實際讀得到什麼。

**重點整理**

- Shell 存取綁付費方案。我們的 dev store 進不去，訂閱 Basic 後可以。
- 貼上一個 MCP URL 就能把我們的檢查工具接進 Shell，免登入、不用金鑰。
- 在自有付費測試店，檢查抓出運費與退換貨政策未公開、付款資訊缺失。
- Shell 草擬政策修復，我們核准，複檢確認兩個缺口修好。付款缺口還在，檢查也照實說。

**揭露：** 我是 SEO Checkup 與 AIViz 的開發者。文中的店是我們自己的付費測試店，不是客戶。SEO Checkup 是獨立工具，不是 Shopify 產品，這也不是官方整合。實測日期 2026-12-23。

## Shell 到底是什麼？

把 Shell 想成後台旁邊的工作間。你說話，agent 草擬。它用真實商店資料工作，這正是價值所在，也是風險所在：用即時資料草擬的變更，上線很快，錯誤也一起。

一個實測提醒。開發商店會看到沒有存取權的訊息。測試店訂閱 Basic 後，Shell 立刻能進。如果你開 shell.app 撞牆，先看商店方案。

## 怎麼把檢查工具接進 Shell？

Shell 接受自訂 MCP server。MCP 就是 agent 呼叫外部工具的標準方式。我們的實測全程複製貼上：

1. 開 shell.app，用商店帳號登入。
2. 到 Settings，再到 Agents、Connections。
3. 選 Add custom MCP server，貼上 `https://aiviz-ten.vercel.app/api/mcp`。

Shell 就多了我們 3 個唯讀工具：`scan_url`、`fix_priorities`、`llms_txt_draft`。唯讀很重要，工具只回報發現，不改你的店。

然後貼這段 prompt，記得換成你的商店網址：

> 用 SEO Checkup MCP 工具檢查我的商店：https://[your-store.myshopify.com]（把中括號換成我的真實商店網址）。先跑 scan_url，再跑 fix_priorities。列出最可能讓 AI 通道賣不出去的 3 個問題，指出要修的確切欄位或頁面。在 Shell 草擬修復，但我逐項核准之前不要發布任何東西。我核准後，再跑一次 scan_url，告訴我改了什麼。

## 實測抓到什麼？

三個缺口，都很無聊，也都是悄悄吃掉銷售的那種：

| 項目 | 修復前 | 核准草稿並複檢後 |
|---|---|---|
| 運費政策 | 未公開 | 已公開，複檢通過 |
| 退換貨政策 | 未公開 | 已公開，複檢通過 |
| 付款資訊 | 缺失 | 仍缺：尚未連接 payment provider |

運費和退換貨政策以草稿形式存在，但買家看不到，替我們回答的 AI 助理也看不到。檢查抓到了。Shell 草擬修復，我們逐項核准，複檢確認兩份政策都讀得到了。

付款是這篇最誠實的部分。測試店沒連 payment provider，AI 還是答不出我們收不收 Apple Pay 或貨到付款。複檢把這個缺口留著，沒有四捨五入成「完成」。會討好你的檢查工具，比沒有還糟。

## 為什麼要到店外驗證？

因為買家從來看不到你的後台。他看到的是 AI 助理怎麼說你的運費、退貨期限、價格。Agentic checkout 現在預設開啟，答錯或商品不符合資格，可能在結帳前就被排除，不是結帳後。

Shell 擅長做變更。它不是設計來稽核外部 AI 通道怎麼描述你，或商品是否還符合 Catalog 與 UCP 資格，如條碼、分類、政策頁。這個店外視角正是我們做 SEO Checkup 的原因。在 Shell 裡建。用 SEO Checkup 驗證。然後才發布。

## 常見問題

### 試這個需要安裝什麼嗎？

不用。開 shell.app，連接上面的 MCP URL，貼上 prompt。檢查工具唯讀、免登入。

### Shell 會自己發布變更嗎？

我們的實測不會。修復停在草稿，我們逐項核准才上線。保持這個習慣，核准後再複檢一次。

### 這是 Shopify 官方整合嗎？

不是。SEO Checkup 是獨立工具。Shell 的自訂 MCP 連接是標準功能，我們跟任何工具一樣使用它。

想在改任何東西之前，先看 AI 讀得到你的店什麼？[到 AIViz 跑免費 60 秒檢查](https://aiviz-ten.vercel.app/)。
