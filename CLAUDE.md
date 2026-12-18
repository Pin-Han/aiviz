# CLAUDE.md

## Project Overview

AIViz — open-source AI visibility checker for e-commerce product pages. Scans a product URL and reports how well AI search engines (ChatGPT, Perplexity, Gemini) can discover, understand, and recommend the product.

**Live**: https://aiviz-ten.vercel.app
**Repo**: https://github.com/Pin-Han/aiviz

## Architecture

Monorepo with three npm workspaces:

```
frontend/   → React 19 SPA (Vite + Tailwind CSS), deployed as Vercel static
api/        → Vercel Serverless Functions (6 endpoints)
shared/     → TypeScript types & constants used by both
```

### API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `api/analyze.ts` | POST | Main analysis — crawl, parse, score, AI assess |
| `api/reports.ts` | POST | Save report to Redis, return short ID |
| `api/reports/[id].ts` | GET | Retrieve saved report by ID |
| `api/ai-answers/start.ts` | POST | AI answer check — read store, prepare 7 policy questions (cached 7 days) |
| `api/ai-answers/ask.ts` | POST | Ask one question via Shopify `ask_business`, return `AnswerRow` |
| `api/og-report.ts` | GET | Serves `/r/:id` shell with report-specific Open Graph tags baked in for crawlers |
| `api/waitlist.ts` | POST | Pro waitlist signup (paid-intent experiment) — email to Redis sorted set `waitlist:pro` |
| `api/gemini-answers.ts` | POST | "Real AI answers": one Gemini Google-Search-grounded sample of the 7 policy questions (Gemini only, daily rate caps protect free allowance; answers never stored server-side per Gemini terms — 7-day copy lives in asker's browser, Search Suggestions rendered unmodified) |
| `api/mcp.ts` | POST | Remote MCP server (stateless streamable HTTP): `scan_url`, `fix_priorities`, `llms_txt_draft`; free + rate limited. Skill at `skills/aiviz/SKILL.md`, registry metadata `server.json` |

### API Internals (not endpoints)

Files under `api/_lib/` and `api/_rules/` are prefixed with `_` so Vercel does NOT deploy them as separate serverless functions (Hobby plan limit: 12). They are bundled into endpoint functions.

- `_lib/crawler.ts` — Fetch page HTML with timeout
- `_lib/parser.ts` — Extract JSON-LD, Open Graph, Meta tags via Cheerio
- `_lib/scorer.ts` — Run all rules against parsed PageData
- `_lib/gemini-provider.ts` — Gemini AI prompts (readability + search simulation)
- `_lib/redis.ts` — Upstash Redis singleton
- `_lib/rate-limiter.ts` — Per-IP + global daily rate limiting
- `_lib/page-detector.ts` — Detect if URL is product/homepage/other
- `_rules/` — 13 scoring rules in 3 categories (accessibility, basic, advanced)
- `_lib/answers/` — AI answer check engine (ported from shopify-seo-checkup, maintained independently)
- `_lib/client-ip.ts` — Client IP from `x-forwarded-for`
- `_lib/discover.ts` — Find policy and product pages from any store URL

### Data Flow

1. `POST /api/analyze` with `{ url, locale }`
2. Crawl HTML → parse structured data (JSON-LD, OG, Meta); find store pages (_lib/discover.ts) and, for a non-product input, score the first product page found
3. Run 13 rules across 3 categories → score 0-130
4. Parallel: check robots.txt + llms.txt live
5. Parallel: Gemini AI readability assessment + search simulation (locale-aware)
6. Return `AnalysisResponse` → frontend renders report
7. Frontend auto-saves report via `POST /api/reports` → URL updates to `/r/:id`
8. Shopify stores: the report's AI answers section calls POST /api/ai-answers/start, then /ask per question (3 concurrent). Shared reports (/r/:id) do not include answers.

### Frontend Routing

No router library. URL-based state detection:
- `/` → Landing page (idle state)
- `/about` → About page
- `/r/:id` → Load report from Redis
- `?r=...` → Legacy compressed report (LZ-string, backwards compat)
- /ai-answers → redirects to / (merged into the report)

### i18n

Custom React context in `frontend/src/i18n/`. Two locales: `zh-TW` (default for `zh-*` browsers) and `en` (fallback). Translation files: `i18n/locales/zh-TW.ts` and `en.ts`.

The `locale` is passed to `POST /api/analyze` so Gemini prompts instruct the model to respond in the user's language.

### Storage

Upstash Redis via Vercel Marketplace. Env vars: `KV_REST_API_URL`, `KV_REST_API_TOKEN`.

- Report sharing: `report:{id}` keys, 30-day TTL
- Pro waitlist: `waitlist:pro` sorted set (email → join timestamp) + `waitlist:pro:meta` hash, no TTL
- Rate limiting: `rate:ip:{ip}` and `rate:global` keys, daily reset at midnight UTC+8
- Falls back to in-memory Map when Redis is not configured (local dev)

### Analytics

Google Analytics 4 (G-Y76NWTCKV1). Seven custom events; register any new
event here in the same PR that adds it, or the funnel data becomes
unreadable history.

| Event | Fired when | Params |
|-------|-----------|--------|
| `analysis_complete` | A fresh scan finishes (not shared-report views) | `analyzed_url`, `score`, `page_type`, `analyzed_substitute` |
| `ai_answers_complete` | An AI-answer run finishes | `question_count`, `maybe_unanswered_count`, `cached` (no store domain) |
| `ai_answers_unsupported` | Store cannot support AI answers | `reason` |
| `shopify_app_click` | Install CTA clicked | `click_location`, `link_url` |
| `blog_feedback` | Blog article feedback vote | `article_slug`, `feedback` |
| `pro_waitlist_click` | Pro waitlist join button clicked (result page) | `click_location`, `price_usd` |
| `pro_waitlist_submit` | Pro waitlist signup succeeded | `click_location`, `price_usd` (no email) |
| `audit_intent_click` | Manual audit reserve button clicked (result page, no payment) | `click_location`, `price_usd` |
| `gemini_answers_complete` | A Gemini Real-AI-answers sample finishes | `question_count`, `source_count` (no store domain) |

## Commands

```bash
npm install                          # Install all workspaces
cd frontend && npm run dev           # Frontend dev server (localhost:5173)
npm test                             # Run all tests (176 tests, API only)
npm run typecheck                    # tsc --noEmit in shared + api + frontend
npm run check                        # typecheck + tests (the PR gate)
cd frontend && npm run build         # Build frontend
# Deploy: merge to main, then trigger the Vercel deployment manually
# (auto-deploy is not wired up) and read it back — see Agent conventions
```

## Key Files

| File | Purpose |
|------|---------|
| `frontend/src/App.tsx` | Main app, routing, language switcher, GA4 events |
| `frontend/src/hooks/useAnalysis.ts` | Analysis state machine (idle/loading/success/error) |
| `frontend/src/components/Report.tsx` | Report layout, verdict, warnings, CTA |
| `frontend/src/components/About.tsx` | /about page |
| `frontend/src/i18n/` | i18n context + locale files |
| `api/analyze.ts` | Main analysis endpoint |
| `api/_lib/gemini-provider.ts` | Gemini prompts — locale-aware |
| `api/_rules/index.ts` | Rule registry (all 13 rules) |
| `shared/types.ts` | All TypeScript interfaces |
| `vercel.json` | Build, rewrites, CORS, function config |

## Agent working conventions

- **Canonical URL is https://aiviz-ten.vercel.app.** The old
  `ai-vision-check-pink.vercel.app` is abandoned; any reference to it in
  code, docs, canonical/OG tags or blog links is a bug — fix it on sight.
- **Branch + PR, never push `main` directly.** Every PR carries check
  evidence: `npm run check` (typecheck in all three workspaces + tests).
  There is deliberately no lint script: the old root `lint` ran
  `--workspaces --if-present` with no workspace defining one, so it passed
  while checking nothing. Reintroduce lint only as a real ESLint setup.
- **No-go zone: `api/_rules/` scoring logic.** The 13 rules and their
  weights are the product's credibility; changes need explicit GM/owner
  approval plus tests proving a perfect input can still reach max score.
- **Answers engine is a port, not a sync.** `api/_lib/answers/` was ported
  from shopify-seo-checkup (`app/services/answers/`, commit 984e7ca) and is
  maintained independently. Fixes there do not flow back automatically —
  when fixing an answers bug, check whether the other repo has it too and
  say so in the PR.
- **Install CTAs go through `frontend/src/utils/shopify.ts`.** Links carry
  `utm_source=aiviz&utm_medium=checker&utm_campaign=<placement>` via
  `shopifyInstallUrl(campaign)` and fire `shopify_app_click` via
  `trackShopifyClick(location)`. No bare `apps.shopify.com` links.
- **GA events are registered in the Analytics table above** in the same PR
  that adds or renames one. No store domains or customer data in params.
- **Deployment is manual until auto-deploy is wired**: after merging to
  `main`, trigger the Vercel production deployment for the `aiviz` project
  and read it back (production commit = `main` HEAD, state READY) before
  calling the change live. A merged PR alone ships nothing here.

## Conventions

- **Vercel Hobby plan**: max 12 serverless functions. Non-endpoint files MUST be under `_` prefixed dirs.
- **i18n**: All user-facing frontend strings go through `t()` from `useI18n()`. Never hardcode text.
- **API errors**: Currently returned in Chinese. Will be locale-aware in a future update.
- **Tests**: Colocated in `__tests__/` next to source files. Run with `vitest`.
- **Commits**: Follow conventional commits (`feat:`, `fix:`, `chore:`).
- **Scoring rules**: Pluggable. Implement `Rule` interface, register in `_rules/index.ts`.
- **Secrets**: `.env` is gitignored. Use `api/.env.example` as template. On Vercel, env vars are set via dashboard or Marketplace integrations.
