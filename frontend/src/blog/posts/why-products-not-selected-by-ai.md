---
title: "Why Your Products Aren't Selected by AI Shopping Assistants"
description: "Products missing from ChatGPT and AI shopping answers usually have a Catalog data problem: missing category, barcode, or product type, or inconsistent data. A self-check list."
date: "2026-12-16"
lang: "en"
tags: ["Shopify", "AI visibility", "Shopify Catalog"]
---

A common merchant complaint right now: "My products never show up when shoppers ask ChatGPT." Before assuming the AI is ignoring you, check the data it reads. AI shopping channels draw on Shopify Catalog product records, and products quietly disappear from consideration when that record is incomplete or inconsistent — not because of your theme, and usually not because of robots.txt.

**Disclosure:** I build SEO Checkup, a free Shopify app that flags missing product data and checks whether AI assistants answer store questions correctly. Everything below can be checked manually in your admin.

## The usual suspects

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

1. Open your product list and sort or filter for products with no category. Assign taxonomy categories to your best sellers first.
2. Check product type on top products: plain words, not internal codes.
3. Look at barcode coverage. Add real GTINs where you have them; leave blank where you do not.
4. Read your top 10 product descriptions as if you were an assistant deciding whether to recommend them. Add the missing specifics: materials, sizing, compatibility, use case.
5. Add alt text to main product images.
6. Confirm prices and availability in the Catalog record match your storefront, especially for variants.
7. Ask an AI assistant a shopper-style question in your category and see who gets mentioned and why.

## Eligibility is not the same as being chosen

Passing Catalog eligibility gets your product into the pool. Being selected depends on how complete, consistent, and readable the record is compared with competitors. That is why two stores selling similar products get very different AI visibility.

For tooling that attacks different parts of this — tracking, catalog fixes, answer accuracy — see our [comparison of AEO and AI visibility apps for Shopify](/blog/best-aeo-ai-visibility-apps-shopify).

## Check your store in 60 seconds

Run the free scan on this site to see how AI assistants read one of your product pages: crawler access, structured data, and readability, with copy-paste fixes.

[Run the free AI visibility check](https://aiviz-ten.vercel.app/?utm_source=blog&utm_medium=article&utm_campaign=not_selected)

Inside Shopify, SEO Checkup flags products missing barcode, type, category, or alt text and checks the answers assistants give about your store. It is free.
