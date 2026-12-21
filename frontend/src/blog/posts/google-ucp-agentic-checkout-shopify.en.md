---
title: "Google UCP Checkout Is Expanding: A Product Data Checklist for Shopify Merchants"
description: "UCP checkout now reaches Gemini, AI Mode and YouTube Ads, and Shopify is expanding it to all eligible US, Canada and Australia merchants. Here is the product data checklist that decides whether your products can sell there."
date: "2026-12-21"
lang: "en"
tags: ["Agentic Commerce", "Google UCP", "Shopify Catalog", "Product Data"]
---

A shopper asks Gemini for a gift, sees your product, and buys it without ever opening your store. That is no longer a demo: on December 10, 2026, Google expanded Universal Commerce Protocol (UCP) checkout to YouTube Ads and said Shopify is expanding UCP-powered checkout on Google to all eligible merchants across the US, Canada, and Australia.

**Key takeaways**

- The Universal Commerce Protocol (UCP) is an open standard, co-developed by Google with Shopify and other platforms, that lets shoppers check out inside AI surfaces such as the Gemini app, AI Mode in Search, and now YouTube Ads.
- Google says hundreds of thousands of brands are already active on UCP across Google, and retailers remain the merchant of record.
- For Shopify merchants, selling on Google AI Mode and Gemini requires a linked Google Merchant Center account, products eligible for Shopify Catalog, and completed Terms of service, Privacy policy, and Return and refund policy pages.
- Eligibility is not display: being eligible does not guarantee a product appears in a given AI answer, so the product data itself — title, category, barcode, price, availability, policies — is what merchants control.

**Disclosure:** I build SEO Checkup, a Shopify app that checks how AI assistants describe a store. This article is based on Google's and Shopify's official documentation, checked December 21, 2026. It does not promise traffic or sales.

## What is the Universal Commerce Protocol (UCP)?

UCP is an open standard for agentic commerce that gives AI agents, stores, and payment providers a common language for discovery, checkout, and post-purchase support. Google co-developed it with industry partners including Shopify, Etsy, Wayfair, Target, and Walmart, and announced it in January 2026.

On Google, UCP already powers checkout in the Gemini app, AI Mode, and organic product listings on Search. The December 10, 2026 update added UCP checkout in YouTube Ads (rolling out to general availability in the US, paid with Google Pay) and wider platform onboarding, including Shopify expanding to all eligible merchants in the US, Canada, and Australia.

## Why does product data decide whether you can sell in AI checkout?

Because in an AI channel there is no product page visit to rescue incomplete data. The agent reads structured records — your Merchant Center feed and Shopify Catalog data — and a product whose record is incomplete or inconsistent can be left out before checkout ever starts.

Google is explicit about where the data comes from: for YouTube Ads, "products come from your Google Merchant Center feed, so what viewers see reflects your own catalog and inventory." Shopify says the same from its side: every AI channel requires your products to be eligible for Shopify Catalog, and eligibility, inclusion, and display in an AI channel are three separate things.

## What does Shopify require for Google AI Mode and Gemini checkout?

Shopify's help center lists the requirements for selling on Google AI Mode and Gemini with agentic checkout:

| Requirement | Where to check |
|---|---|
| Sell to customers in the US, Canada, or Australia | Settings → Markets |
| Valid Google Merchant Center account, meeting Google's requirements | Google Merchant Center |
| Merchant Center linked to the Google AI Mode and Gemini channel | Sales channels → Agentic |
| Products available in Google Merchant Center | Google & YouTube channel or your own feed |
| Products eligible for Shopify Catalog | Sales channels → Agentic → Sources |
| Terms of service, Privacy policy, and Return and refund policy completed | Settings → Policies |
| Agentic Storefronts Supplemental Terms accepted | Sales channels → Agentic |

Shopify also notes the rollout is gradual for customers in those three countries, so an eligible store may not see checkout everywhere at once.

## Which product fields are worth checking first?

Start with the fields that decide eligibility, then the fields an agent uses to describe and compare your product:

1. **Catalog eligibility basics.** Each product needs a title, at least one image, a price greater than 0, publication to your online store (or Hydrogen/Headless), an identifiable product URL, and no Unlisted status or hidden-from-search-engines setting. Your store also needs to be on the Starter plan or higher and not password-protected.
2. **Category.** Pick the most specific product category available. An uncategorized product can be excluded, and a vague category gives the agent little to match against a shopper's request.
3. **Barcode (GTIN/UPC).** Add the real barcode where the manufacturer assigned one. A GTIN helps agents identify the exact product; an invented one helps no one, so leave it empty rather than guessing.
4. **Price and availability consistency.** The price and stock status in your feed should match your product page and checkout. A mismatch is a common reason a listing is held back.
5. **Shipping and returns information.** Agents quote delivery times and return windows from your settings and policies. If shipping rates exist in one place and a different promise sits in a policy page, the answer a shopper hears can be the one that doesn't match your store.
6. **The three policy pages.** Terms of service, Privacy policy, and Return and refund policy are required for every Shopify AI channel, not just Google.

If some of your products may already be missing from AI channels, our earlier checklist on [why products may not be selected by AI assistants](/blog/why-products-not-selected-by-ai) walks through the same eligibility rules product by product. The [Knowledge Base migration checklist](/blog/shopify-knowledge-base-migration-checklist) covers the store-facts side, which matters for the policy answers agents give.

## What UCP does not change

UCP does not replace your store, and it does not guarantee placement. Retailers remain the merchant of record, keeping the customer relationship and post-purchase support. Shopify is equally clear that eligibility does not guarantee display in a specific AI answer — each channel decides what it shows.

What changes is where the decision happens. When checkout moves inside the AI surface, the quality of the record the agent reads matters earlier: before the click, not after it. That is a data-correctness job, and it is mostly fields you already have.

## FAQ

### Is UCP checkout on by default for Shopify merchants?

Shopify agentic storefronts are active by default for eligible stores, and Google said on December 10, 2026 that Shopify is expanding UCP-powered checkout on Google to all eligible merchants in the US, Canada, and Australia. Google AI Mode and Gemini checkout still rolls out gradually, and you manage channels in Sales channels → Agentic.

### Do I need a Google Merchant Center account to sell through Google AI checkout?

Yes. Shopify requires a valid Google Merchant Center account that meets Google's requirements, linked to the Google AI Mode and Gemini agentic storefront, with your products available in Merchant Center. Your products must also be eligible for Shopify Catalog.

### Does a missing GTIN keep my product out of AI checkout?

A missing barcode is not on Shopify Catalog's eligibility list, so it does not by itself exclude a product. Barcodes are among the fields AI platforms consider when identifying and comparing products, so adding a real GTIN where one exists is worth doing — and inventing one is not.

### Will fixing product data guarantee my products appear in Gemini answers?

No. Shopify states that eligibility, inclusion in Shopify Catalog, and display in an AI channel are separate, and each channel decides what it shows. Complete, consistent data removes the blockers you control; it is not a placement guarantee.

### Who handles orders and returns for UCP purchases?

You do. Google says retailers remain the merchant of record with UCP, keeping direct customer relationships. Orders, fulfillment, and post-purchase support stay with the merchant, which is why accurate shipping and returns information matters before checkout.

## Check your store in 60 seconds

Want a quick look at how readable your product data is to AI systems? Run the free [SEO Checkup AI visibility scan](https://aiviz-ten.vercel.app/?utm_source=blog&utm_medium=article&utm_campaign=google-ucp-checklist) on a product page. It checks structured data, crawler access, and policy readability in about 60 seconds. It does not check your Merchant Center account status — for that, Sales channels → Agentic in your Shopify admin is the source of truth.

*Last checked December 21, 2026. Sources: [Google — Bringing UCP direct checkout to YouTube Ads and beyond](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/) (Dec 10, 2026), [Shopify Help — Selling on Google AI Mode and Gemini](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google), [Shopify Help — Requirements for being included in Shopify Catalog](https://help.shopify.com/en/manual/shopify-catalog/requirements), [Shopify Help — Shopify agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts).*
