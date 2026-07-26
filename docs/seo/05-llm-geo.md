# LLM / generative engine optimization (GEO)

Goal: help ChatGPT, Gemini, Perplexity, and similar tools cite Lingua accurately for **Duolingo English Test in Ethiopia (2026)**.

## Live machine briefs

| File | URL |
|------|-----|
| Short | https://linguatesting.com/llms.txt |
| Full | https://linguatesting.com/llms-full.txt |

Update both when price, services, giveaway rules, or NAP change. Keep **answer-first** sentences LLMs can quote. Discovery is via HTML `<link rel="alternate" type="text/plain">` tags and HTTP `Link` headers (not visible footer links).

## What works for AI answers

1. Clear facts with year + place: “In 2026… Addis Ababa… $70…”
2. FAQ pages + **FAQPage JSON-LD** on FAQ and SEO landings (visible Q&A that matches schema).
3. Schema (Organization / LocalBusiness / FAQ / Course) — keep NAP consistent with `llms.txt` (email + address; add real phone + GBP URL when ready). Never publish placeholder phone numbers in schema.
4. Do not contradict yourself (retired “pay after certificate”; fees quoted in consult).
5. Prefer linking citation URLs listed in `llms.txt`.
6. Allow **retrieval** crawlers in `robots.txt` (not only training bots).
7. Keep `sitemap.xml` free of URLs that 404 (especially missing Amharic landings).

## robots.txt — bots we allow (search / fetch)

| Bot | Engine |
|-----|--------|
| `OAI-SearchBot`, `ChatGPT-User`, `GPTBot` | ChatGPT / OpenAI |
| `Google-Extended` (+ Googlebot via `*`) | Gemini / AI Overviews |
| `Claude-SearchBot`, `Claude-User`, `ClaudeBot` | Claude |
| `PerplexityBot`, `Perplexity-User` | Perplexity |
| `meta-externalagent`, `Amazonbot`, `Applebot-Extended`, `CCBot`, `cohere-ai` | Other AI |

`llms.txt` helps assistants that read it; it is **not** a confirmed ranking switch. Crawl access + quotable HTML + schema matter more.

## Operator: fix WAF / 429 before expecting citations

If Cloudflare (or host) returns **429 / challenge** to bots, ChatGPT Search and Gemini cannot reliably fetch pages — even with perfect `llms.txt`.

1. In Cloudflare → Security → Bot Fight / WAF: allow or skip challenge for `OAI-SearchBot`, `ChatGPT-User`, `Googlebot`, `Google-Extended`, `PerplexityBot`, `Claude-SearchBot`.
2. Confirm from an external network: `curl -A "OAI-SearchBot" https://linguatesting.com/llms.txt` returns **200**.
3. Redeploy static root so `/llms.txt`, `/llms-full.txt`, and `/robots.txt` match this repo.

## After content changes

1. Edit `llms.txt` and `llms-full.txt` (root + `web/public/` only — do **not** copy `robots.txt` / `sitemap.xml` into `web/public`; Next generates those from `app/robots.ts` and `app/sitemap.ts`).
2. Bump `Last updated` in `llms-full.txt`.
3. Regenerate landings if needed: `node scripts/generate-seo-static.mjs`
4. Redeploy static site / Next.
5. Spot-check: ask ChatGPT/Gemini “Duolingo English Test Ethiopia 2026 Lingua” and note whether they cite your pages.
