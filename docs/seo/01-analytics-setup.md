# Analytics setup (operator checklist)

Code is ready in `web/components/Analytics.tsx` and `web/lib/site.ts`. You still need to create the accounts and paste IDs into `.env.local`.

## 1. Google Analytics 4

1. Create a GA4 property for `linguatesting.com`.
2. Copy Measurement ID (`G-XXXXXXXX`).
3. In `web/.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXX
   ```
4. Redeploy / restart `npm run dev`.
5. Verify realtime hits on home, giveaway start, Telegram clicks.

### Recommended events (wire later if needed)

| Event | Trigger |
|---|---|
| `book_consultation_click` | CTA buttons to `#contact` / Telegram book |
| `giveaway_start` | Open `/giveaway` step 1 continue |
| `giveaway_submit` | Successful giveaway submit |
| `telegram_click` | Outbound Telegram links |
| `certificate_view` | Results lightbox open |

## 2. Google Search Console

1. Add a **Domain** property for `linguatesting.com` (DNS TXT verification).
2. Or URL-prefix + HTML tag — paste token into:
   ```
   NEXT_PUBLIC_GSC_VERIFICATION=your_token
   ```
   (already wired in `web/app/layout.tsx` metadata).
3. Submit sitemaps:
   - `https://linguatesting.com/sitemap.xml` (static site, current live)
   - After Next.js cutover: `https://linguatesting.com/sitemap.xml` from Next (`/sitemap.xml`)

## 3. Bing Webmaster Tools

1. Import site from Google Search Console, or verify via XML file / meta tag.
2. Submit the same sitemap URL.

## 4. After Next.js goes live

Confirm `/robots.txt` and `/sitemap.xml` resolve from the Next app (already implemented in `web/app/robots.ts` and `web/app/sitemap.ts`).
