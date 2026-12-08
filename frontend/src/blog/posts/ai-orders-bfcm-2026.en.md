---
title: "AI Orders Grew 6.6x Over BFCM. How Many Were Yours?"
description: "Shopify says orders from AI channels grew 6.6x this Black Friday Cyber Monday, and Adobe measured AI-referred visits converting 68% better than other traffic. Nobody published what share of revenue AI actually drove. Here's how to find your own AI traffic in Shopify and GA4 in ten minutes — and check what AI reads on your product pages."
date: "2026-12-05"
lang: "en"
tags: ["AI visibility", "Shopify", "GEO"]
---

On December 1, Shopify published its Black Friday Cyber Monday numbers: $18.1 billion in global merchant sales, up 24% from last year. A few lines from the bottom of the list:

> AI-driven traffic to Shopify merchant storefronts was up **5.8x**. Orders from AI channels were up **6.6x** from 2025.

Over the same weekend, Adobe found that shoppers who clicked through to U.S. retail sites from AI tools converted **68%** better than visitors from channels like social and paid search. A year earlier the gap was 38%. On Cyber Monday it widened to 72%.

Great numbers. My first reaction was still: **6.6x of what?**

## The number nobody published

I read Shopify's release end to end. It gives growth multiples, not the share of orders that came from AI. Adobe is the same: as CMSWire points out, Adobe did not disclose what share of Black Friday visits came from AI sources.

That isn't a gotcha — multiples always look best on a small base. But one analytics company's data points the other way. Quantum Metric found that in the five days before Cyber Monday, 3.01% of AI-referred visits ended in a purchase, **below** the 3.82% retail average. The two measure differently (Adobe compares AI with non-AI channels, Quantum Metric with all visits), and Adobe and Salesforce both sell AI products.

So the honest summary is:

1. AI referrals are **growing fast**. Everyone's data agrees.
2. AI referrals are **still small**. How small, nobody says.
3. The people who click through **buy more readily**, according to most of the data. That makes sense: by the time a shopper clicks, they've done the comparing inside the AI conversation.

Point 3 is the one that matters. If the comparison happens inside the AI's answer, whether a shopper ends up in your store depends less on your ads and more on whether you're in that answer.

## Who is sending the shoppers

DataDome analyzed retail traffic from November 22 to 30. Two sets of numbers are worth keeping:

**Referrals are almost entirely ChatGPT.** Of AI-referred shopping sessions, ChatGPT drove 95.3%, Gemini 3.8%, Perplexity 0.7%, and Claude, Copilot and everything else combined 0.1%. Gemini was small but the fastest-growing, up 6.5x from the first week of November to Black Friday.

**A different set of agents goes to checkout.** AI agent requests on checkout pages rose 77%. Meta's Muse made up nearly half of agent cart and checkout requests and Anthropic's Claude 27%; ChatGPT, the second-largest agent overall, was under a tenth at checkout.

One line from the report every store owner should read: robots.txt and crawler allow lists govern whether an agent can *read* a page, not whether it can submit a cart.

For most independent Shopify stores, the first layer is still the one that matters today: **can AI read you, and is what it reads correct?** If it can't, nothing downstream applies.

## Ten minutes to find your own AI traffic

Enough of everyone else's multiples. Here's how to get yours.

**In Shopify admin:** go to Analytics → Reports and open the sessions report broken down by referrer. Set the range to Nov 27 – Dec 1 and compare it with the same length of time in early November. Look for `chatgpt.com`, `gemini.google.com`, `perplexity.ai` and `copilot.microsoft.com`. Links from ChatGPT usually carry `utm_source=chatgpt.com`, so you can also filter by UTM source.

**In GA4:** the default channel grouping buries AI traffic inside "Referral". Go to Admin → Data display → Channel groups, create a custom group, and add a channel called "AI" where Session source matches this regex:

```
chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai
```

Drag it above Referral, or Referral will claim those sessions first. Now you can compare the AI channel's conversion rate against your other channels and see whether Adobe's 68% holds for your store.

You'll usually land in one of two places:

- **AI traffic exists and converts well:** the channel is worth tending. Make sure the price, stock and specs AI reads for your top products are correct.
- **It's close to zero:** don't conclude your customers don't use AI. The likelier explanation is that AI can't read your pages, or reads them and doesn't find enough to recommend you.

## Before the next sale, check what AI reads

The second half of the holiday season is still ahead. Pick the three products you're pushing hardest and do two things for each:

1. **Make sure crawlers aren't blocked.** Some themes, apps and Cloudflare bot settings block AI search crawlers like `OAI-SearchBot` — the one ChatGPT search uses to fetch the pages it links to — and `PerplexityBot`. If they can't get in, you won't be in the answer.
2. **Check the structured data.** Price, currency, availability, brand, ratings. These are the fields AI compares on; every missing one is a reason not to recommend you. If your sale runs as an automatic discount, AI may still be reading the full price ([more on that here](/blog/holiday-sale-price-ai.en)).

[Run the product URL through AIViz](https://ai-vision-check-pink.vercel.app/) to cover both at once: it checks whether robots.txt blocks AI crawlers, including `OAI-SearchBot`, and shows the product data a machine actually reads from your page, with copy-paste fixes for anything missing.

6.6x is Shopify's number. Your share of it is in your own analytics — and whether AI sends you the next shopper depends on whether what it reads is what you meant it to read.

---

*Sources: [Shopify — BFCM 2026 results](https://www.shopify.com/news/bfcm-data-2026), [DataDome — AI Agents Outpaced Humans During Black Friday 2026](https://datadome.co/threat-research/ai-agents-outpaced-humans-during-black-friday-2026/), [CMSWire — Adobe Black Friday and Cyber Monday data, Quantum Metric data](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/), [Adobe — Holiday Shopping Report](https://business.adobe.com/resources/holiday-shopping-report.html).*
