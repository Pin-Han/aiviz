---
title: "Build in Shell, Verify with SEO Checkup: What We Tested on Our Own Store"
description: "Shopify Shell drafts changes from your live store data. We connected our MCP checker inside Shell on our own paid test store and ran the full loop: connect, scan, draft, approve, re-check."
date: "2026-12-23"
lang: "en"
tags: ["Shopify Shell", "Agentic Commerce", "MCP", "AI Answers"]
---

Shopify Shell is a chat workspace at shell.app. Sign in with your store account, describe what you want, and a team of agents drafts it from your live store data: a page, a product update, a small app. Drafts first. Nothing goes live until you say so.

That speed cuts both ways. A draft can also carry a wrong shipping promise, or quietly drop the barcode an AI channel needs to list your product. So we tested a simple loop on our own store: let Shell build, then verify what AI shoppers will actually read before anything ships.

**Key takeaways**

- Shell access is tied to a paid plan. Our dev store could not get in; a Basic subscription could.
- You can connect our checker to Shell by pasting one MCP URL. No sign-in, no API key.
- On our own paid test store, the check found shipping and returns policies that were not public, plus missing payment information.
- Shell drafted the policy fixes, we approved them, and a re-check confirmed both gaps were closed. The payment gap stayed open, and the check said so.

**Disclosure:** I build SEO Checkup and AIViz. The store in this test is our own paid test store, not a customer. SEO Checkup is an independent tool, not a Shopify product, and this is not an official integration. Tested December 23, 2026.

## What is Shell, in plain terms?

Think of Shell as a workshop next to your admin. You talk, agents do the drafting. It works on real store data, which is the point, and also the risk: a change drafted from live data can go live fast, mistakes included.

One practical note from our test. A development store got a "you don't have access" message. After we subscribed the test store to Basic, Shell opened right away. If you try shell.app and hit a wall, check the store's plan first.

## How do you connect a checker to Shell?

Shell accepts custom MCP servers. MCP is just a standard way for an agent to call outside tools. In our test the whole setup was copy and paste:

1. Open shell.app and sign in with your store account.
2. Go to Settings, then Agents, then Connections.
3. Choose Add custom MCP server and paste `https://aiviz-ten.vercel.app/api/mcp`.

That gives Shell three read-only tools from us: `scan_url`, `fix_priorities`, and `llms_txt_draft`. Read-only matters. The tools report what they find; they do not edit your store.

Then paste a prompt like this, with your own store URL swapped in:

> Use the SEO Checkup MCP tools on my store: https://[your-store.myshopify.com] (replace the bracketed part with my real store URL). First run scan_url, then fix_priorities. List the top 3 problems that could stop AI channels from selling my products, with the exact field or page to fix. Draft the fixes in Shell, but do not publish anything until I approve each change. After I approve, run scan_url again and show me what changed.

## What did the test actually find?

Three gaps, all boring, all the kind that cost sales quietly:

| Item | Before | After approving the draft and re-checking |
|---|---|---|
| Shipping policy | Not public | Public, re-check passed |
| Returns policy | Not public | Public, re-check passed |
| Payment information | Missing | Still missing: no payment provider connected yet |

The shipping and returns policies existed in draft form but were not visible to shoppers, or to AI assistants answering for us. The check caught that. Shell drafted the fixes, we approved each one, and the re-check confirmed both policies were readable.

Payment is the honest part of this story. The test store has no payment provider connected, so AI still cannot say whether we take Apple Pay or cash on delivery. The re-check kept that gap open instead of rounding it up to "done". A checker that flatters you is worse than no checker.

## Why verify outside the store at all?

Because the buyer never sees your admin. They see what an AI assistant says about your shipping, your returns window, your prices. Agentic checkout is on by default now, so a wrong answer or an ineligible product can get you dropped before checkout, not after.

Shell is good at making changes. It is not built to audit how outside AI channels describe you, or whether your products still carry the details AI needs to recommend and sell them, like barcodes, categories, and policy pages. That outside view is the job we built SEO Checkup for. Build in Shell. Verify with SEO Checkup. Then publish.

## FAQ

### Do I need to install anything to try this?

No. Open shell.app, connect the MCP URL above, and paste the prompt. The checker tools are read-only and need no sign-in.

### Does Shell publish changes on its own?

In our test, no. Fixes stayed as drafts until we approved them one by one. Keep it that way, and re-check after you approve.

### Is this an official Shopify integration?

No. SEO Checkup is an independent tool. Shell's custom MCP connection is a standard feature, and we use it the same way any tool can.

Want to see what AI reads on your store before you change anything? [Run the free 60-second check on AIViz](https://aiviz-ten.vercel.app/).
