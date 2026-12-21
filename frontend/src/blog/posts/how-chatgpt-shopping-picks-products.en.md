---
title: "How ChatGPT Shopping Picks Products — and What Shopify Merchants Can Fix"
description: "ChatGPT product discovery runs on the Agentic Commerce Protocol, and Shopify product data already flows in through Shopify Catalog. Here is how selection works and which fields merchants control."
date: "2026-12-21"
lang: "en"
tags: ["ChatGPT Shopping", "Agentic Commerce", "Shopify Catalog", "Answer Accuracy"]
---

A shopper describes what they want, ChatGPT compares options side by side, and your product is either in that comparison or it is not. OpenAI's product discovery update explains the plumbing: the Agentic Commerce Protocol (ACP) now supports discovery, and for Shopify merchants, product data is already integrated into ChatGPT through Shopify Catalog.

**Key takeaways**

- The Agentic Commerce Protocol (ACP) is the open standard OpenAI built with Stripe so merchants can share product feeds and promotions with AI agents; OpenAI expanded ACP from checkout into product discovery.
- Shopify merchants need no separate ChatGPT integration: OpenAI says product data is already integrated through Shopify Catalog, helping products appear more accurately and completely in relevant conversations.
- OpenAI moved away from its first Instant Checkout design because it did not offer enough flexibility; merchants use their own checkout while ChatGPT focuses on discovery.
- What merchants control is the record: Catalog eligibility, complete product fields, and policy answers that match the store.

**Disclosure:** I build SEO Checkup, a Shopify app that checks how AI assistants describe a store. Our app asks buyer-style questions through Shopify's Ask tools and compares the answers with your store information; it does not query ChatGPT directly. This article is based on OpenAI's and Shopify's official documentation, checked December 21, 2026.

## What is the Agentic Commerce Protocol (ACP)?

ACP is an open standard, developed by OpenAI with Stripe, that defines how AI agents and merchants exchange product data, promotions, and checkout information. OpenAI first used it for Instant Checkout, then expanded it to product discovery so catalogs are, in OpenAI's words, "fully represented in ChatGPT."

Merchants can connect through several delivery paths, including third-party providers such as Salesforce and Stripe. Large retailers including Target, Sephora, Nordstrom, Lowe's, Best Buy, The Home Depot, and Wayfair have integrated ACP for discovery, according to OpenAI.

## How do Shopify products get into ChatGPT?

Through Shopify Catalog, automatically. OpenAI states: "For merchants on Shopify, product data is already integrated into ChatGPT through Shopify Catalog, helping products appear more accurately and completely in relevant user conversations. No additional work is required from individual merchants."

Shopify's side of the same pipe: agentic storefronts are active by default for eligible stores, every AI channel requires products to be eligible for Shopify Catalog, and ChatGPT is one of the channels that reads products through Catalog. Purchases complete on the merchant's own store, so your checkout, policies, and post-purchase experience stay yours.

That "no additional work" line is about connection, not data quality. The catalog record is only as complete as the product data behind it.

## What decides whether your product is in the comparison?

OpenAI describes richer, more visual shopping with side-by-side comparison of price, reviews, and features, and says it improved speed, relevance, and product coverage. It does not publish a ranking formula, and no one outside OpenAI can promise placement.

What is documented is the input side. Shopify Catalog eligibility is the floor:

| Layer | What it means | Where to check |
|---|---|---|
| Store eligibility | Starter plan or higher, no storefront password, account in good standing | Sales channels → Agentic |
| Product eligibility | Title, at least one image, price above 0, published, identifiable URL, not Unlisted or hidden from search engines | Products in your admin |
| Policy completeness | Terms of service, Privacy policy, Return and refund policy completed | Settings → Policies |
| Data completeness | Category, barcode, type, vendor, tags, variant option names, alt text | Each product page |

Above that floor, completeness is what an agent has to work with. A product with a specific category, a real barcode, clear variant names, and descriptive alt text gives the comparison something accurate to show. A product missing those fields can still be eligible — it just gives the agent less to say, and more room for an answer that doesn't match your store.

Our earlier piece on [why products may not be selected by AI assistants](/blog/why-products-not-selected-by-ai) goes through the eligibility rules in detail, and [what AI answers your customers](/blog/ai-answers-your-customers.en) looks at the policy-answer side.

## Why do policy answers matter if discovery is about products?

Because shoppers ask follow-up questions. "How long is shipping?" "Can I return this?" The answers come from your store's published information — policies, shipping settings, and the store facts Shopify maintains for agents. When those sources disagree with each other, the answer a shopper hears can be the one that doesn't match your checkout.

Three checks cover most of it:

1. **Shipping promise vs. shipping settings.** If your policy page says 3–5 business days and your rates say something else, line them up.
2. **Returns window in one place.** The return and refund policy is required for AI channels; make sure the number of days is the same everywhere it appears.
3. **Payment options stated plainly.** If you offer installments or specific payment methods, say so where an agent can read it.

## What changed with Instant Checkout?

OpenAI is candid about it: the initial version of Instant Checkout "did not offer the level of flexibility that we aspire to provide," so merchants use their own checkout experiences while OpenAI focuses on product discovery. For merchants, the practical read is that ChatGPT is currently a discovery surface that sends higher-intent shoppers to your store — which makes the accuracy of the product card and the policy answers around it the part worth your time.

## FAQ

### Do Shopify merchants need to apply to appear in ChatGPT shopping?

No separate application is required for the Catalog path. OpenAI says Shopify product data is already integrated through Shopify Catalog with no additional work required from individual merchants. Your store and products still need to meet Shopify Catalog eligibility, and agentic storefronts are active by default for eligible stores.

### Can I pay to rank higher in ChatGPT product results?

OpenAI describes ACP discovery as representing merchant catalogs in relevant conversations and does not offer a paid placement product for these results in its merchant documentation. Treat anyone selling guaranteed ChatGPT placement with caution; the documented levers are eligibility and data completeness.

### Does being in Shopify Catalog guarantee my product shows in ChatGPT?

No. Shopify states that eligibility, inclusion in Shopify Catalog, and display in an AI channel are separate, and each channel decides what it shows. Catalog inclusion makes a product available to be picked; it is not a display guarantee.

### What should I fix first: product data or policies?

Eligibility blockers first — a product that is Unlisted, hidden from search engines, missing an image, or priced at 0 is out entirely. Then policy consistency, because shipping and returns answers are where a mismatch is most visible to a shopper who is ready to buy.

### Does SEO Checkup ask ChatGPT about my store directly?

No. Our Shopify app asks buyer-style questions through Shopify's Ask tools and compares the answers with your store information. The free AIViz scan also offers a clearly labeled Gemini-based answer sample. Neither is a direct ChatGPT query, and we say so in the product.

## Check your store in 60 seconds

Run the free [SEO Checkup AI visibility scan](https://aiviz-ten.vercel.app/?utm_source=blog&utm_medium=article&utm_campaign=chatgpt-shopping) on a product page to see how readable your structured data and policies are to AI systems. For Catalog eligibility itself, Sales channels → Agentic in your Shopify admin shows your product count and any ineligibility reason.

*Last checked December 21, 2026. Sources: [OpenAI — Powering Product Discovery in ChatGPT](https://openai.com/index/powering-product-discovery-in-chatgpt/), [Shopify Help — Shopify agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts), [Shopify Help — Requirements for being included in Shopify Catalog](https://help.shopify.com/en/manual/shopify-catalog/requirements), [Shopify Help — Shopify Catalog and product discovery for agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products).*
