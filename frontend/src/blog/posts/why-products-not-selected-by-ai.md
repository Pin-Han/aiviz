---
title: "Why Your Products May Not Be Selected by AI Assistants — and What to Check First"
description: "Products missing from ChatGPT and AI shopping answers usually have a Catalog data problem: missing category, barcode, or product type, or inconsistent data. A self-check list."
date: "2026-12-16"
lang: "en"
tags: ["Shopify", "AI visibility", "Shopify Catalog"]
---

A question we hear often from merchants: "My products never show up when shoppers ask ChatGPT — is the AI ignoring my store?" Usually the answer is simpler and more fixable than that. AI shopping channels draw on Shopify Catalog product records, and a product can drop out of consideration when that record is incomplete or inconsistent — not because of your theme, and usually not because of robots.txt. Let's look at the data the assistant reads.

**Shopify Catalog eligibility** means a product record is complete enough to be included in the pool AI shopping channels can recommend from. Eligibility gets a product into the pool; how complete and consistent the record is helps decide whether it gets chosen.

**Disclosure:** I build SEO Checkup, a free Shopify app that flags missing product data and checks whether AI assistants answer store questions correctly. Everything below can be checked manually in your admin.

**Key takeaways**

- Products are usually passed over because of **Catalog data gaps** — missing category, vague product type, thin descriptions — not because an assistant is ignoring the store.
- A missing barcode/GTIN alone does not exclude a product, and inventing one creates a bigger problem than leaving the field blank.
- Inconsistent price, availability, shipping, or returns information across sources makes assistants hedge or skip.
- Start with your best sellers: category, product type, description specifics, and alt text cover most of the gap.

## What is usually worth checking first?

### 1. No category assigned
A free-text product type is not the same as a category from Shopify's taxonomy. The category tells the agent what the product actually is. Products with no category are hard to match to a shopper's request, so they lose to products that are classified.

### 2. Product type left blank or vague
"Misc", "New", or an internal SKU-style label gives the agent nothing to match against plain-language questions. Product type and tags should describe the product in words a shopper would use.

### 3. Missing barcode / GTIN
Missing a GTIN by itself does not kick a product out — plenty of handmade and private-label products appear without one. But a missing identifier plus missing category plus thin description adds up to a record the agent cannot trust. And never invent a barcode to fill the field: a fake GTIN colliding with someone else's product creates a worse mess than leaving it blank.

### 4. Thin or missing descriptions and alt text
Agents summarize what they can read. A product with a one-line description and no image alt text gives the assistant almost nothing to recommend with, even if it is technically eligible.

### 5. Inconsistent data across sources
Price, availability, shipping, and returns information that disagree between your product data, policy pages, and settings make agents hedge or skip. The store-level version of this problem is covered in our [Knowledge Base migration checklist](/blog/shopify-knowledge-base-migration-checklist).

## Self-check list

| Check | Where to look | What "good" looks like |
|---|---|---|
| Category | Product list, filtered for no category | Taxonomy category assigned, best sellers first |
| Product type | Top products | Plain words a shopper would use, not internal codes |
| Barcode / GTIN | Product details | Real GTINs where you have them; blank where you do not |
| Description | Top 10 products | Materials, sizing, compatibility, and use case spelled out |
| Image alt text | Main product images | A short description of what the image shows |
| Price & availability | Catalog record vs. storefront | Matching, including variants |

Then ask an AI assistant a shopper-style question in your category and see who gets mentioned and why. Reading your top product descriptions as if you were the assistant deciding whether to recommend them is a surprisingly effective final pass.

## Eligibility is not the same as being chosen

Passing Catalog eligibility gets your product into the pool. Being selected depends on how complete, consistent, and readable the record is compared with competitors. That is why two stores selling similar products get very different AI visibility.

For tooling that attacks different parts of this — tracking, catalog fixes, answer accuracy — see our [comparison of AEO and AI visibility apps for Shopify](/blog/best-aeo-ai-visibility-apps-shopify).

## FAQ

**Why don't my products show up in ChatGPT shopping answers?**
The most common reason is a Shopify Catalog data gap: no taxonomy category, a vague product type, or a thin description gives the assistant little to match against a shopper's request. Checking those fields on your best sellers is a good first step.

**Do I need a barcode or GTIN for AI shopping channels?**
Not by itself. Plenty of handmade and private-label products appear without a GTIN. A missing identifier matters most when it combines with a missing category and a thin description — and a made-up barcode is worse than a blank field.

**Is it my theme or robots.txt keeping products out of AI answers?**
Usually neither. AI shopping channels read Shopify Catalog product records, so incomplete or inconsistent product data is a far more common cause than theme code or crawler settings.

**What should I fix first if I only have an hour?**
Start with your best sellers: assign taxonomy categories, use plain-language product types, add description specifics (materials, sizing, compatibility, use case), and add alt text to main images. That covers most of what an assistant needs to recommend a product with confidence.

## Check your store in 60 seconds

Run the free scan on this site to see how AI assistants read one of your product pages: crawler access, structured data, and readability, with copy-paste fixes.

[Run the free AI visibility check](https://aiviz-ten.vercel.app/?utm_source=blog&utm_medium=article&utm_campaign=not_selected)

Inside Shopify, SEO Checkup flags products missing barcode, type, category, or alt text and checks the answers assistants give about your store. It is free.
