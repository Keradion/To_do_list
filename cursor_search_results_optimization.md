# Search results optimization
_Exported on 8/7/2026 at 12:50:23 GMT+3 from Cursor (3.14.7)_

---

**User**

our page is displayed in searc hresults but it is not at the top. we may have issues with meta tags and desctipyions . also the pages descriptions are not attractive for students to click our page. this is baded on google perofrmance report. how do we measure our weaknesses and make our page at top  i may provide google performance result 

---

**Cursor**

Reviewing your site's SEO setup and meta tags so we can pinpoint weaknesses and suggest concrete improvements.


Checking your SEO docs and current meta descriptions to tailor recommendations.


You're dealing with two related but different problems: **where you rank** (position) and **whether people click** (CTR). Google Performance reports usually mix both. Here's a practical framework tailored to Lingua.

---

## Step 1: Separate ranking from click appeal

In **Google Search Console → Performance**, look at each query and ask:

| Signal | What it means | Fix |
|--------|---------------|-----|
| High impressions, **position 15–30**, low clicks | You appear but aren't visible enough | Content depth, backlinks, technical SEO |
| High impressions, **position 3–10**, low CTR | People see you but don't click | Rewrite titles & meta descriptions |
| Low impressions | Google doesn't trust you for that query yet | New landing pages, internal links, authority |

**The rule from your own monitoring doc:** queries with **impressions but low CTR → rewrite titles/metas** (`docs/seo/04-monitoring.md`).

Share your GSC export (Queries + Pages tabs) and we can flag exact pages to fix first.

---

## Step 2: What to measure weekly

You already have a keyword tracker in `docs/seo/04-monitoring.md`. Fill it from these sources:

### Google Search Console (free, essential)
1. **Performance → Queries** — sort by impressions, filter CTR &lt; 3%
2. **Performance → Pages** — which URLs get traffic vs. which don't
3. **Search appearance** — check FAQ rich results, review stars
4. **Pages → Indexing** — soft 404s, duplicate content
5. **Experience → Core Web Vitals** — mobile speed affects ranking

### Manual SERP checks (Ethiopia)
Search in **incognito** with location set to Addis Ababa:
- `duolingo english test ethiopia`
- `duolingo test center addis ababa`
- `duolingo english test price ethiopia`

Note: who ranks #1–3, their title/description style, and whether they use FAQ snippets or star ratings.

### Baseline metrics to record now
- Average position per keyword (GSC)
- CTR per page (GSC)
- Indexed page count vs. submitted sitemap
- Google Business Profile views (local SEO)

---

## Step 3: Weaknesses already visible in your site

Your Next.js SEO foundation is solid (JSON-LD, sitemap, hreflang, landing pages). These gaps likely hurt both ranking and clicks:

### A. Meta descriptions read like specs, not student benefits

Current home description:

> *"Lingua DET Package 14,500 ETB in Addis Ababa: Free prep material; Quiet room; Laptop; Internet; Pre-test setup support; 24-hour result delivery..."*

Students scan for **outcomes and trust**, not feature lists. Compare with what gets clicks:
- **Emotion:** "Doubt you'll pass the DET?"
- **Proof:** "4.9★ · Since 2022 · Real student scores"
- **Urgency/value:** "Free consultation · Win a free DET monthly"
- **Local:** "Addis Ababa exam room with stable internet"

### B. Price inconsistency (hurts trust in snippets)

- Next.js dictionaries: **14,500 ETB**
- Landing pages & static HTML: **13,500 ETB**

Google may show conflicting info in snippets. Pick one price and align every surface.

### C. Five core pages missing full social/OG tags

FAQ, giveaway, partners, results, and testimonials don't use `buildMetadata()` — so shared links and some crawlers get incomplete previews.

### D. OG image is an SVG

Many platforms (WhatsApp, Facebook, LinkedIn) prefer **1200×630 PNG/JPG**. Students often discover you via shares, not just Google.

### E. Legacy vs. Next.js duplication

Root `sitemap.xml` still lists `.html` URLs while Next serves clean URLs. If GSC indexes both, you split ranking signals.

---

## Step 4: Write descriptions students actually click

Use this formula for titles and meta descriptions:

**Title (50–60 chars):** `[Primary keyword] + [Location] + [Differentiator] | Lingua`

**Description (140–155 chars):** `[Student pain point]. [Proof/trust signal]. [Clear CTA benefit].`

### Example rewrites

| Page | Current (weak) | Stronger alternative |
|------|----------------|----------------------|
| Home | Feature list ending in "Official fee is separate" | *"Struggling with the Duolingo English Test? Lingua in Addis Ababa: 1:1 prep since 2022, quiet exam room, results in ~24 hrs. 4.9★ from real students. Book free consult."* |
| Price page | Long fee breakdown | *"DET costs $70 — but what if you fail? Lingua Package includes prep book, exam room & faster results. See exact price in Birr. Free consultation."* |
| Test center | Technical room specs | *"Take your DET without Wi-Fi drops. Lingua's Addis Ababa center: backup power, laptop, proctor support. Walk in ready — book your slot."* |
| FAQ | "2026 answers: DET price..." | *"DET price in Ethiopia? Test room in Addis? How to prep? All 2026 answers from Lingua — Ethiopia's DET prep since 2022. Read before you pay $70."* |

**Title tips for students:**
- Lead with the question they type: *"Duolingo English Test Price in Ethiopia (2026)"*
- Add a hook: *"— Prep + Exam Room Included"*
- Use `(2026)` — your competitors likely do too

---

## Step 5: Roadmap to reach top 3

Rankings take weeks/months, but CTR improvements can show in days after Google re-crawls.

### Week 1–2: Fix what Google already shows
1. Align price everywhere (13,500 vs 14,500)
2. Rewrite meta descriptions for top 5 GSC pages by impressions
3. Switch FAQ, testimonials, results, giveaway, partners to `buildMetadata()`
4. Add a proper OG image (1200×630 PNG with logo + "DET Prep · Addis Ababa")
5. Confirm GSC sitemap points only to Next.js URLs (`/sitemap.xml`, not `.html`)

### Week 3–6: Strengthen ranking signals
1. **Internal linking:** link blog posts → landing pages → home (anchor text: "DET prep Addis Ababa")
2. **Expand thin pages:** add 800+ words + FAQ schema on price and test-center pages
3. **Student proof:** surface real scores on `/results` in meta ("Students scored 120–145")
4. **Local SEO:** Google Business Profile with reviews, photos, "Duolingo test center" category
5. **Backlinks:** university forums, study-abroad Telegram groups, Ethiopian education blogs (`docs/seo/03-outreach.md`)

### Week 7–12: Content that wins long-tail queries
Your blog already targets high-value queries (score chart, universities list, vs IELTS). Publish 1–2 posts/month and interlink to money pages.

**90-day targets** (from your doc): ≥10 keywords in top 10, ≥3 in top 3.

---

## Step 6: What to send me from Google Performance

If you share a screenshot or CSV export, I can give page-specific rewrites:

1. **Queries tab** — top 20 by impressions (columns: Query, Clicks, Impressions, CTR, Position)
2. **Pages tab** — same for URLs
3. Any queries where **position &lt; 10 but CTR &lt; 2%** — these are quick wins
4. **Indexing → Pages** — any "Excluded" or "Crawled - not indexed" URLs

---

## Quick self-check you can run today

1. Google: `site:linguatesting.com` — how many pages indexed?
2. Google: `duolingo english test ethiopia` — where do you appear? What do top 3 titles/descriptions look like?
3. [Rich Results Test](https://search.google.com/test/rich-results) — paste your homepage URL; confirm FAQ and Organization schema show
4. GSC → Performance → filter **Last 28 days** → sort by **Impressions descending** → note pages with CTR under 3%

---

**Bottom line:** You're likely indexed but losing on **click appeal** (descriptions too technical) and possibly **authority** (competitors with more backlinks/reviews). Meta tag fixes are the fastest lever; ranking to #1–3 needs content depth + local trust signals over 2–3 months.

Paste your Google Performance data when ready — I'll map exact queries to title/description rewrites and tell you which code files to update.

---

**User**


Top queries
Clicks
Impressions
duolingo test center	1	11
duolingo english test center	1	4
the test	1	1
duolingo english test price in ethiopia	0	61
duolingo english test in ethiopia	0	17
duolingo test price in ethiopia	0	16
how much is det	0	2
toefl exam price in ethiopia	0	2
english language school in addis ababa	0	1
det price	0	1, 

---

**Cursor**

Analyzing your GSC query data against the pages that should rank for those terms and their current titles/descriptions.


Your GSC data points to a clear pattern: **Google is showing you for the right searches, but almost nobody clicks.** Here is what it means and what to change.

---

## Diagnosis from your numbers

| Query | Impressions | Clicks | CTR | Problem |
|-------|------------:|-------:|----:|---------|
| **duolingo english test price in ethiopia** | 61 | 0 | **0%** | Biggest leak — price intent, zero clicks |
| **duolingo test price in ethiopia** | 16 | 0 | **0%** | Same page, same issue |
| **duolingo english test in ethiopia** | 17 | 0 | **0%** | Homepage/overview not compelling |
| **duolingo test center** | 11 | 1 | 9% | Only query getting clicks |
| **duolingo english test center** | 4 | 1 | 25% | Good CTR, low volume |
| **how much is det** / **det price** | 3 | 0 | 0% | Price page not answering fast enough |

**Total:** ~112 impressions, **2 clicks** (~1.8% CTR). A healthy CTR for positions 5–10 is usually **3–8%**. You are well below that on your highest-volume queries.

This is primarily a **click appeal problem**, not an indexing problem. Google trusts you enough to show Lingua; students are choosing someone else in the results.

---

## Why your price page gets 61 impressions and 0 clicks

Your current snippet for `/duolingo-english-test-price-ethiopia` likely looks like this:

**Title:** `Duolingo English Test Price in Ethiopia (2026)`

**Description:** *"Duolingo English Test price in Ethiopia and Duolingo test price in Ethiopia (2026): official fee $70 USD. Lingua Package 13,500 ETB includes 24-hour results (vs 48), exclusive DET prep material, internet, laptop, secondary camera..."*

What students scanning Google see:

1. **The answer is buried** — they want `$70` / `13,500 Birr` first, not repeated keywords
2. **It reads like SEO spam** — "Duolingo English Test price in Ethiopia and Duolingo test price in Ethiopia" twice in one line
3. **No trust signal** — no "Since 2022", no stars, no "Addis Ababa"
4. **No reason to click** — competitors may show a cleaner price answer or a known brand (Duolingo itself, IELTS centers)
5. **Title has no brand** — `| Lingua` builds recognition on repeat searches

Someone searching **"how much is det"** wants: **`$70 (~13,500 Birr) — includes exam room in Addis Ababa`**. Your snippet does not lead with that.

---

## Recommended title and description rewrites

These are ready to paste into `web/content/landings/en.ts` and `web/content/dictionaries.ts`.

### 1. Price page — fixes 61 + 16 + 3 impressions

**File:** `web/content/landings/en.ts` → `duolingo-english-test-price-ethiopia`

| Field | Current | Proposed |
|-------|---------|----------|
| **metaTitle** | `Duolingo English Test Price in Ethiopia (2026)` | `DET Price in Ethiopia 2026: $70 / 13,500 Birr \| Lingua` |
| **lede** (becomes meta description) | Keyword-stuffed feature list | `How much is the Duolingo English Test in Ethiopia? Official fee: $70 (~13,500 Birr). Lingua Package includes prep book, exam room, laptop & results in ~24 hrs. Addis Ababa.` |

Why this works: leads with the question students ask, puts the number in the first line, adds local trust.

---

### 2. Ethiopia overview — fixes 17 impressions

**File:** `web/content/landings/en.ts` → `duolingo-english-test-ethiopia`

| Field | Current | Proposed |
|-------|---------|----------|
| **metaTitle** | `Duolingo English Test In Ethiopia (2026) \| Prep & Exam Room` | `Duolingo English Test Ethiopia 2026 — Prep & Exam Room \| Lingua` |
| **lede** | Long feature paragraph | `Take the Duolingo English Test in Ethiopia without the stress. 1:1 prep since 2022, secure purchase, quiet exam room in Addis Ababa. Results in ~24 hrs. Free consultation.` |

---

### 3. Test center — already working; optimize further

**File:** `web/content/landings/en.ts` → `duolingo-test-center-addis-ababa`

| Field | Current | Proposed |
|-------|---------|----------|
| **metaTitle** | `Duolingo English Test Center (2026)` | `Duolingo Test Center Addis Ababa 2026 \| Lingua` |
| **lede** | Technical room specs | `Duolingo test center in Addis Ababa — stable internet, power backup, laptop & proctor support. Don't risk a failed exam at home. Book your DET slot with Lingua.` |

You already get clicks here. Adding **"Addis Ababa"** to the title matches how students search.

---

### 4. Homepage — backup for broad queries

**File:** `web/content/dictionaries.ts` → `meta.homeDescription`

| Current | Proposed |
|---------|----------|
| Feature list with semicolons | `Doubt you'll pass the Duolingo English Test? Lingua in Addis Ababa: 1:1 prep since 2022, exam room, ~24 hr results. 4.9★ from real students. Book free consult — or win a free DET.` |

---

## One more thing: check your position

In GSC → Performance → Queries, add the **Position** column for each query above.

| If average position is… | Focus on… |
|---------------------------|-----------|
| **1–5** with 0% CTR | Meta rewrites only — quick win |
| **6–15** | Meta rewrites + stronger H1 and first paragraph on the page |
| **15+** | Content depth, backlinks, internal links — meta alone won't fix it |

If you can share positions for the top 5 queries, we can tell you whether meta fixes alone are enough.

---

## Priority action list (this week)

1. **Rewrite price page meta** — highest impact (77+ impressions, 0 clicks)
2. **Fix price inconsistency** — site shows both 13,500 and 14,500 Birr; pick one everywhere
3. **Add dedicated `metaDescription` field** on landing pages instead of truncating `lede` — keeps page copy and SERP snippet separate
4. **Request re-index** in GSC for the price URL after changes (URL Inspection → Request Indexing)
5. **Track weekly** in your `docs/seo/04-monitoring.md` sheet:

| Query | Baseline CTR | After meta fix (W2) |
|-------|-------------|---------------------|
| duolingo english test price in ethiopia | 0% (61 imp) | target 3%+ |
| duolingo test price in ethiopia | 0% (16 imp) | target 3%+ |

---

## Expected outcome

After meta rewrites, if your average position is **6–12**:
- Price queries: **0% → 3–5% CTR** = ~2–3 clicks/month from those queries alone
- As position improves with content and links: **5–8% CTR** at top 5

Meta fixes typically show in Google within **3–14 days** after re-crawl.

---

If you want, I can apply these title and description changes directly in `web/content/landings/en.ts` and `web/content/dictionaries.ts`, and add a separate `metaDescription` field so SERP snippets are optimized without changing the on-page copy.

---

**User**

duolingo english test ethiopia - no search appearnace some at the top 1. premiumdet.com
https://www.premiumdet.com
·
ነዚ ገጽ ተርጉሞ
Ace your Duolingo English Test with our premium services in Addis Ababa, Ethiopia. We solve payment, internet, and preparation issues for students ... 2.  9,999 ETB. Contact Us. Duolingo. Taken Online Pricing Includes Rich Study Materials In a Flash Drive to Take Home. 4,999 ETB. Contact Us. PTE. Exam Dates:
 3. Duolingo English Test in Ethiopia (2026). The fastest English test for Ethiopian students. Take it from home, or book through Maraki and use our test center ...duolingo test center addis ababa 1. premiumdet.com
https://www.premiumdet.com
·
ነዚ ገጽ ተርጉሞ
Bole TM-5 Tower, 2nd Floor, Addis Ababa; +251 9 47 44 84 40 · support@premiumdet.com. © 2026 Premium Duolingo English Test Services. All right 2. Duolingo English Test in Ethiopia (2026)

Maraki Consultancy
https://marakischolarship.com › services
·
ነዚ ገጽ ተርጉሞ
Bole Shewa Dabo, Getu Commercial Center, 8th Floor #806, Addis Ababa. +251 960 612 222. +251 960 612 224. Stay Updated. Join 5,000+ Ethiopian students we are third duolingo english test price ethiopia
 this is wehre we are lossing         Web resultsIELTS, TOEFL & Duolingo English Tests in EthiopiaMaraki Consultancyhttps://marakischolarship.com › servicesEnglish Tests in Ethiopia ; IELTS · ~19,000 ETB · 2h 45m ; TOEFL iBT · ~16,000 ETB · ~2 hours ; Duolingo English Test · $70 USD · 1 hour.
                             additional context next we will fix the meta tag issues 

