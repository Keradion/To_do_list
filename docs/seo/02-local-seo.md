# Local SEO checklist (Google Business Profile + NAP)

## NAP (already in site code)

Footer and LocalBusiness schema use values from env (`web/lib/site.ts`):

```
NEXT_PUBLIC_BUSINESS_PHONE=+251 …
NEXT_PUBLIC_BUSINESS_EMAIL=hello@linguatesting.com
NEXT_PUBLIC_BUSINESS_STREET=Bole Sub-city, Addis Ababa
NEXT_PUBLIC_BUSINESS_LAT=9.0192
NEXT_PUBLIC_BUSINESS_LON=38.7525
NEXT_PUBLIC_GBP_URL=https://g.page/…   # after claim
```

**Action:** replace placeholder phone/street with your real public NAP. Keep the exact same strings on Google Business Profile.

## Google Business Profile

1. Create/claim listing at https://business.google.com
2. Primary category: **Language school**
3. Secondary: **Educational testing service** (or Tutoring service)
4. Service area: Addis Ababa / Ethiopia
5. Hours: Mon–Fri 09:00–18:00, Sat 09:00–13:00 (match schema)
6. Upload ≥8 photos: exam room, prep session, exterior, certificates (with permission)
7. Seed Q&A (DET price, location, pay-after-result, booking)
8. Post weekly (giveaway, results, tip of the week) linking to SEO pages
9. Paste the GBP share URL into `NEXT_PUBLIC_GBP_URL`

## Directories (Ethiopia)

List with identical NAP:

- 2Merkato / local business directories
- University student-union notice boards / WhatsApp communities (link to DET Ethiopia page)
- Study-abroad consultancy partner sites (reciprocal — see outreach doc)

## Schema

`LocalBusiness` + `EducationalOrganization` are injected site-wide from `web/app/[locale]/layout.tsx`.
