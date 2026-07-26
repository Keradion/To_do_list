# SEO Baseline Audit — Lingua

Snapshot before the SEO push begins. All numbers to be populated by the operator once GSC + rank tracker are live; the code/on-page state is filled in here so we can measure delta after implementation.

## 1. Site inventory

### Static site (`c:\Users\atutor\Desktop\LINGUA\`)

| URL | Title | H1 (approx) | JSON-LD present |
|---|---|---|---|
| `/index.html` | English Proficiency Test Prep Addis Ababa \| Lingua Ethiopia | Doubt you'll pass your Duolingo English Test? | Org + WebSite |
| `/giveaway.html` | Free Duolingo English Test Giveaway Ethiopia \| Lingua | Get a chance to take the Duolingo English Test for free | none |
| `/partners.html` | Partner with Lingua — English Proficiency Support Addis Ababa | Help your students succeed | none |
| `/results.html` | Student Results — DET Scores \| Lingua Ethiopia | All DET scores from Lingua students | none |
| `/faq.html` | FAQ — Duolingo English Test Prep Addis Ababa \| Lingua | Common questions | FAQPage |
| `/am/index.html` | የዱኦሊንጎ እንግሊዝኛ ፈተና ዝግጅት አዲስ አበባ \| ሊንጉዋ | (AM mirror) | Org + WebSite |
| `/am/giveaway.html` | ነጻ የዱኦሊንጎ እንግሊዝኛ ፈተና ስጦታ \| ሊንጉዋ | (AM mirror) | none |
| `/am/partners.html` | ከ Lingua ጋር ይተባበሩ — አዲስ አበባ | (AM mirror) | none |
| `/am/results.html` | የተማሪዎች ውጤት — DET ነጥቦች \| ሊንጉዋ | (AM mirror) | none |

### Next.js app (`web/`)

Locales: `en` (no prefix), `am` (`/am`). Pages exist for `/`, `/giveaway`, `/partners`, `/results`, `/faq`. JSON-LD is present only on the home page (organization + website graph). Sitemap in `web/app/sitemap.ts` currently lists the same 5 paths in both locales.

## 2. Technical gaps identified (pre-work)

- `sitemap.xml` missing `/am/faq.html` alternate.
- Only home page carries organization schema — inner pages have no JSON-LD.
- No LocalBusiness schema (blocks local pack ranking).
- No Course schema on prep offering.
- No BreadcrumbList schema.
- No visible NAP (address / phone) — blocks Google Business Profile trust signals.
- No analytics (GA4, GSC verification).
- `<img>` tags in Next.js hero + results grid — not using `next/image` (LCP hit).
- Fonts loaded via external `<link>` in Next.js layout — not `next/font` (render-blocking, layout shift risk).
- Meta descriptions on legacy pages are functional but not keyword-optimized for our target cluster ("duolingo english test ethiopia", "duolingo test price", etc.).
- No dedicated pages for high-intent keywords: `duolingo test center`, `duolingo test price`, `duolingo test materials`, `ielts ethiopia`, `toefl ethiopia`.
- No blog / topical content.

## 3. Target keyword baseline

Rank tracker (to be filled once tracking is live — see `[docs/seo/10-monitoring.md](docs/seo/10-monitoring.md)`):

| # | Keyword | Cluster | Baseline pos | Target 90d |
|---|---|---|---:|---:|
| 1 | duolingo english test | DET-core | — | ≤10 |
| 2 | duolingo english test ethiopia | DET-geo | — | ≤3 |
| 3 | duolingo test addis ababa | DET-geo | — | ≤3 |
| 4 | duolingo english test price | DET-price | — | ≤5 |
| 5 | duolingo english test price ethiopia | DET-price | — | 1 |
| 6 | duolingo test cost ethiopia | DET-price | — | ≤3 |
| 7 | duolingo test center addis ababa | DET-center | — | 1 |
| 8 | duolingo test center ethiopia | DET-center | — | 1 |
| 9 | duolingo test room addis ababa | DET-center | — | 1 |
| 10 | duolingo english test preparation | DET-prep | — | ≤5 |
| 11 | duolingo test preparation ethiopia | DET-prep | — | 1 |
| 12 | duolingo test course addis ababa | DET-prep | — | 1 |
| 13 | duolingo english test materials | DET-materials | — | ≤5 |
| 14 | duolingo test practice ethiopia | DET-materials | — | ≤3 |
| 15 | duolingo test sample questions | DET-materials | — | ≤5 |
| 16 | ielts addis ababa | IELTS-geo | — | ≤10 |
| 17 | ielts ethiopia | IELTS-geo | — | ≤10 |
| 18 | ielts preparation ethiopia | IELTS-geo | — | ≤10 |
| 19 | toefl addis ababa | TOEFL-geo | — | ≤10 |
| 20 | toefl ethiopia | TOEFL-geo | — | ≤10 |
| 21 | duolingo vs ielts | comparison | — | ≤10 |
| 22 | duolingo vs toefl | comparison | — | ≤10 |
| 23 | duolingo english test score chart | informational | — | ≤5 |
| 24 | universities accept duolingo english test | informational | — | ≤5 |
| 25 | የዱኦሊንጎ ፈተና | AM | — | 1 |

## 4. Success metrics (90-day)

- ≥10 keywords in top 10, ≥3 in top 3.
- Organic sessions from Ethiopia +300% vs baseline.
- Google Business Profile: 500+ views/month, 20+ direction requests.
- ≥15 quality backlinks acquired.
- LCP <2.5s, CLS <0.1, INP <200ms on mobile (measured via GSC Core Web Vitals report).
