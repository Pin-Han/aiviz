---
title: "Shopify Knowledge Base App Is Ending Jan 15: A Migration Checklist"
description: "Shopify's Knowledge Base app stops after January 15, 2027. Where the new Agentic knowledge base lives, what moved automatically, and what to check so AI answers stay correct."
date: "2026-12-16"
lang: "en"
tags: ["Shopify", "AI visibility", "Knowledge base"]
---

If you used Shopify's Knowledge Base app to control what AI shopping assistants say about your store, the ground moved. Shopify's October 26, 2026 changelog says the knowledge base is now built into the admin under **Sales channels > Agentic > Knowledge base**, and the standalone app will no longer be available after **January 15, 2027**. The app can no longer be installed from the App Store.

**Disclosure:** I build SEO Checkup, a free Shopify app that checks whether AI assistants answer questions about your store correctly. This checklist is written so you can do the migration check manually, with or without any app.

## What moved automatically — and what did not

- **1,000 facts or fewer in the old app:** Shopify transferred and published your facts in the new knowledge base automatically.
- **More than 1,000 facts:** nothing moved. You need to re-add the facts you want to keep before January 15, 2027.
- **Facts Shopify drafts from your storefront:** these stay unpublished until you review and publish them. This is the step merchants most often miss — a drafted fact sitting unpublished does nothing for AI answers.
- The new knowledge base holds up to 1,000 facts in total, counting generated and merchant-added facts.

## The migration checklist

1. **Open the new page.** Sales channels > Agentic, then Knowledge base in the Sources section. Confirm you can access it; store owners and staff with the right permissions can manage it.
2. **Check what actually published.** Do not assume the transfer was clean. Read the published facts for shipping, returns, payment, and contact details, and compare each one against your current settings — shipping zones, return policy page, Settings > Payments.
3. **Review unpublished drafts.** Facts Shopify scanned from your storefront wait for your approval. Publish the accurate ones, fix or discard the rest.
4. **Hunt for contradictions.** The most common failure is not a missing fact, it is two sources disagreeing: an old policy page says returns are 30 days, your settings say 14, and the AI picks one at random. Compare pages against settings, not against what you remember setting up.
5. **Re-add facts if you were over 1,000.** Prioritize the questions shoppers actually ask: shipping cost and time, return window, payment methods, warranty, contact.
6. **Ask an AI assistant yourself.** Open ChatGPT or a similar assistant and ask what your store charges for shipping, how long returns take, and which payment methods you accept. Compare with reality. That is the answer your shoppers are getting.

## Why this matters beyond the deadline

The knowledge base holds the non-product facts AI agents use about your store, and published facts are available to AI applications through Shopify's Storefront MCP. In other words, whatever is published there is what assistants will quote. A stale shipping fact is not a cosmetic issue; it is a wrong promise made to a shopper in your name.

Migration is also a good moment to check the product side: if AI assistants never mention your products at all, that is usually a Catalog data problem, which I covered in [why your products may not be selected by AI](/blog/why-products-not-selected-by-ai). For a broader view of tools in this space, see our [comparison of AEO and AI visibility apps for Shopify](/blog/best-aeo-ai-visibility-apps-shopify).

## Check your store in 60 seconds

Want a quick read on how AI assistants see your store today? Run the free scan on this site — it checks crawler access, structured data, and AI readability for a product page, no install needed.

[Run the free AI visibility check](https://aiviz-ten.vercel.app/?utm_source=blog&utm_medium=article&utm_campaign=kb_migration)

And if you want the answer-accuracy check automated inside Shopify — 10 common customer questions, wrong or incomplete answers flagged with the field to fix — that is what SEO Checkup does. It is free.
