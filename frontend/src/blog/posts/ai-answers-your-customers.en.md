---
title: "AI Now Answers Your Customers for You. Can It Tell Them the Shipping Cost?"
description: "Adobe: on Black Friday 2026, shoppers arriving from AI tools converted 68% better than any other channel. But when Search Engine Journal tested 88 Shopify stores, not one store's AI policy tool could say what shipping costs. AI shopping is moving from finding products to answering customers. Here's the latest research, plus our own test of a Taiwanese brand."
date: "2026-11-30"
lang: "en"
tags: ["AI Shopping", "Agentic Commerce", "Shopify"]
---

In August and September, Bill Hunt at Search Engine Journal ran a simple test. He took the store-policy tool Shopify offered to AI agents and asked it questions the way a shopper would.

"What does shipping cost to Boston, and when will it arrive?" Out of 88 stores, not one gave a usable answer.

"Can I cancel an order after placing it, and by when?" Two out of 88.

"Can used or open-box items be returned?" Five out of 88.

The answers were sitting on those stores' policy pages. One line from the article stuck with me: the tool can find the answer when the question sounds like a policy page, and can't when the question sounds like a buyer.

The trouble is that the people asking these questions are always buyers.

## From finding products to answering customers

Start with this year's numbers.

According to Adobe, clicks from AI chat tools to U.S. retail sites **doubled** year over year on Black Friday. Those visitors converted **68% better** than other traffic (up from 38% last year) and generated **126% more revenue per visit**. Salesforce forecast that AI would influence $75.8 billion of global online sales during Cyber Week, roughly one in five dollars.

On its Q3 earnings call, Shopify said AI traffic to its merchants grew 2.6x year over year and AI-driven orders grew 3.3x.

Stop there and you might think AI is already doing the buying. It isn't. Riskified surveyed 5,100 consumers in the U.S., U.K., Japan, Mexico and Brazil in September:

- **80%** had used AI for some part of shopping;
- only **11%** had completed a purchase inside an AI tool;
- just **7%** were comfortable letting AI buy something without their approval;
- **43%** want to approve every purchase themselves.

Put the two sets of numbers side by side and the picture is clear. Shoppers still press "checkout" themselves. But the questions before that moment — which store is better, what does shipping cost, when will it arrive, can I return it — are increasingly asked of an AI first.

At this stage AI isn't the cashier. It's the sales associate.

## Where the associate gets its answers

Until recently, when an AI answered "what does this store charge for shipping," it was crawling your website or reading someone else's. This year Shopify changed that: AI agents can now ask your store directly.

Shopify's Agentic channel (Sales channels → Agentic in the admin) is open to ChatGPT, Google AI Mode and Gemini, and Microsoft Copilot, and it is on by default for eligible stores. Under this setup, an agent that wants your shipping or return terms can ask through Shopify's Ask interface, and a model on Shopify's side writes the answer from your store's data. In November, Shopify announced that the older policy tool SEJ tested is being replaced by the new Ask interface.

That means something new: **for the first time, there is an "official" version of what AI says about your store.** It doesn't live on your website, and you can't see what it says. Shopify's own documentation is blunt about it: getting an answer doesn't mean your store actually provides that information.

## We asked a real store

Is the new Ask interface any better? We picked a Taiwanese baby-products brand whose four policy pages (shipping, refunds, terms of service, contact) are all published, and asked seven questions in a shopper's voice:

| A shopper asks | The AI's answer |
|---|---|
| How much is shipping to Taiwan, and what's the free-shipping minimum? | Confirms Taiwan is in the delivery area, **but gives no cost or threshold** |
| After I order, how many days until it arrives? | **Delivery time isn't stated, so it can't say** |
| Do you ship internationally? | Hong Kong, Macau and Taiwan; other regions aren't listed |
| How long do I have to return an item? | 30-day review period after delivery, items returned as received ✓ |
| Can I return something I've opened or used? | Yes within the review period, if restored to its original state ✓ |
| What payment methods can I use? | **Payment methods aren't stated** |
| How do I contact customer service? | Gives the support email ✓ |

The return questions were answered well — far better than the old tool in SEJ's test. But the three things shoppers care about most before buying — **what shipping costs, when it arrives, how they can pay** — the AI couldn't answer at all.

My first guess was that the AI had misread something. Then I opened the store's policy pages, and the AI turned out to be honest:

- The "Shipping policy" page contains the **return policy**. Review period and refund percentages are spelled out carefully, but there isn't a word about shipping cost or delivery time.
- The "Terms of service" are the terms for the brand's mobile app — accounts and intellectual property, nothing about payment.

Shipping fees and payment options probably only appear at checkout. That's fine for a person: they'll see it when they get there. But an AI doesn't put the item in a cart and walk to checkout on the shopper's behalf. It can only read what you've written down, and this wasn't written down.

This isn't unusual. Plenty of stores published their policy pages from a template at launch, or copied them over from an old site, and titles that don't match their contents are common. That used to affect the few people who clicked into a policy page. Now it decides how AI answers every customer who asks about shipping.

## "I don't know" is more common than "wrong"

Earlier posts here covered AI quoting the wrong price. This test showed me something else: **more often than giving a wrong answer, AI says the information isn't available.**

That sounds harmless. It isn't. Picture a shopper comparing two baby monitors in an AI assistant. For one store, the AI says "free shipping, arrives in three days, installments available." For the other, it says "the shipping cost isn't stated." The shopper won't go dig through the second store's website. They'll pick the first.

And when AI does get it wrong, who gets blamed? Rithum surveyed 1,046 online shoppers in the U.S. and U.K. this spring: 58% said that when an AI recommendation contains wrong product information, they blame the brand or retailer, not the AI.

What you don't spell out, AI won't fill in for you. What it does fill in, you'll answer for.

## Three things you can do now

**1. Open every policy page, check that the title matches the content, then rewrite it as answers.** Your shipping policy should actually contain shipping costs and delivery times. Don't just write "shipping is calculated by region." Spell out the numbers and conditions: "Shipping within the U.S. is $6, free on orders over $75. Orders ship in 1–2 business days and arrive in 3–5. We accept credit cards, Apple Pay and PayPal." SEJ's conclusion was that AI can find content that looks like an answer. So write the answer.

**2. Fill in Shopify's Knowledge Base.** Under Sales channels → Agentic, you can add questions and answers for AI agents. Shipping cost, delivery time, payment methods and cancellation rules are the ones to write first.

**3. Ask it yourself.** It's hard to improve what you can't see. [Put your store's URL into AIViz](https://ai-vision-check-pink.vercel.app/). If you're on Shopify, the report's "What does AI tell your customers?" section asks your store's AI shopping assistant seven shopper questions and shows each answer next to your own policy text, so you can see at a glance which ones the AI may not have answered. For the full ten questions (including product questions) and how to fix each one, install the free [SEO Checkup](https://apps.shopify.com/seo-checkup) app.

AI is already standing at your door greeting your customers. At least make sure it knows what shipping costs.

---

*Sources: [Search Engine Journal — Your Store Is "Agent-Ready" By Default, We Tested 122 Shopify Stores](https://www.searchenginejournal.com/your-store-is-agent-ready-by-default-we-tested-122-shopify-stores/591767/) (Oct 14, 2026), [CMSWire — Adobe Black Friday Data Shows Chatbot Shoppers Outbuy Everyone Else](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/) (citing Adobe Analytics, Nov 28, 2026), [Salesforce Cyber Week 2026 forecast (via Ordoro)](https://blog.ordoro.com/2026/11/19/ai-cyber-week-2026-sales/), [Shopify Q3 2026 earnings call transcript](https://stockanalysis.com/stocks/shop/transcripts/725032-q3-2026/), [Riskified — Agentic Commerce Pulse Consumer Survey](https://www.riskified.com/press/agentic-commerce-pulse-consumer-survey-november-2026/) (Oct 27, 2026), [Shopify — Ask documentation](https://shopify.dev/docs/agents/ask), [Search Engine Journal — Shopify Retires Knowledge Base App, Moves AI Agent Facts To Admin](https://www.searchenginejournal.com/shopify-ai-agent-knowledge-base-admin/594551/), [Rithum — The New Discovery Engine (via FashionUnited)](https://fashionunited.com/news/retail/when-ai-shares-incorrect-information-58-of-shoppers-blame-the-brand/2026032671432). Store test: AIViz, Nov 30, 2026; store name withheld.*
