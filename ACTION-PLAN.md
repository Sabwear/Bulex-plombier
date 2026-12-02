# Prioritized SEO Recovery Action Plan — `bulex-loodgieter.com`

**Date:** 27 November 2026  
**Based on:** [`FULL-AUDIT-REPORT.md`](./FULL-AUDIT-REPORT.md)  
**Status:** Ready for owner approval before applying code edits.

---

## Phase 1 — Immediate Blockers (Do This Week)

### 1. Stop Programmatic SEO Doorway-Page Bloat (`Quick Win` — High Impact, Low Effort)
- **Why:** 90 programmatic city pages make up **50.0% of the 180-URL sitemap**, and 52 of them (26 cities × 2 languages, including Antwerpen, Gent, Brugge, Leuven, Aalst, Kortrijk) have only **13.7%–24.2% unique content** — directly triggering Google's 2025–2026 Scaled Content Abuse / Doorway Page filters.
- **Action (choose Option A or B):**
  - **Option A (Safest — Recommended):** Update `config/bulex/indexability.ts` so `isIndexableArea(slug)` returns `true` **only** for pages that meet the `≥40%` unique content gate (initially restoring the 19 profiled Brussels pairs, or trimming even further to your top 5–10 core revenue cities where you actually operate). All other city pages stay live for users with `noindex, follow` and are automatically excluded from `sitemap.xml`.
  - **Option B (Strongest Long-Term Local SEO):** Consolidate the 45 city pages into **6–8 deep regional/provincial hub pages** (e.g., *Brussel*, *Antwerpen*, *Oost-Vlaanderen / Gent*, *West-Vlaanderen / Brugge-Kortrijk*, *Vlaams-Brabant / Leuven*, *Limburg / Hasselt*), each with 600+ words of genuinely unique regional housing/heating info, and `301`-redirect thin city slugs to their regional hub.

### 2. Remove Automatic `Accept-Language` 307 Redirect on Canonical `/` (`Quick Win` — High Impact, Low Effort)
- **Why:** `config/bulex/middleware.ts:12` returns `HTTP/2 307 -> /en` for English `Accept-Language` headers on `/`, conflicting with `canonical=https://bulex-loodgieter.com` and `hreflang="x-default"`.
- **Action:** Remove the `Accept-Language` `307` redirect on `/`. Always serve Dutch (`200 OK`) on `/` and rely on `hreflang` + a non-intrusive language banner/switcher for English visitors.

### 3. Verify Search Console & Cloudflare Logs (`Immediate Diagnostic` — 10 Minutes)
- **Action (Owner in browser):**
  1. In **Google Search Console → Security & Manual Actions → Manual actions**, check for any *Scaled content abuse* or *Spam* action.
  2. In **Google Search Console → Indexing → Pages**, check counts for *"Crawled – currently not indexed"* and *"Discovered – currently not indexed"* (especially `/loodgieter/*` and `/en/service-areas/*`).
  3. In **Cloudflare Dashboard → Security → Events**, filter by `User-Agent contains Googlebot` to confirm `0%` `403`/Managed Challenge blocks on verified Google crawlers.

---

## Phase 2 — Quick Technical Wins (Week 1–2)

### 4. Normalize Root Canonical & Hreflang Trailing Slash (`Quick Win`)
- **Action:** Align `<link rel="canonical">` and `hreflang` on `/` and `/en` with `sitemap.xml` (`https://bulex-loodgieter.com/`) in `app/bulex/[locale]/[[...path]]/page.tsx` and `config/bulex/routes.ts`.

### 5. Enable Edge Caching on Static/Editorial Pages (`Quick Win`)
- **Why:** `export const dynamic = 'force-dynamic'` currently sends `Cache-Control: private, no-store` (`cf-cache-status: DYNAMIC`) on every page.
- **Action:** Once the `Accept-Language` redirect on `/` is removed, replace `force-dynamic` with ISR (`export const revalidate = 3600`) on public content routes so Cloudflare/Hostinger can cache HTML and improve TTFB & crawl efficiency.

### 6. Fix English City Naming on `/en/service-areas/*` (`Quick Win`)
- **Action:** Display English city names (`Brussels`, `Antwerp`, `Ghent`, `Bruges`, `Leuven`, `Liège`) in EN titles, H1s, and copy instead of Dutch names (`Brussel`, `Antwerpen`, `Gent`, `Luik`).

---

## Phase 3 — High-Impact Strategic Fixes (Weeks 2–4, Closing Competitor Gaps)

### 7. Publish Real Belgian E-E-A-T & Upgrade Schema to `Plumber` / `HVACBusiness` (`Strategic` — Highest Conversion + Local Ranking Lift)
- **Requires real owner data (do NOT invent):**
  - Registered company name & **Belgian VAT / Enterprise number (`BE 0xxx.xxx.xxx`)**
  - Physical business address (or verified service-area HQ)
  - Technician certifications (**G1 / G2**, **CERGA**, *erkend technicus gasvormige brandstoffen*, Bulex partner proof)
  - Real **Google Business Profile** link & genuine customer reviews
- **Code action once provided:** Add verified details to footer, `/juridisch` (`/en/legal`), `Testimonials.tsx`, and upgrade `Organization` JSON-LD in `page.tsx:45` to `["LocalBusiness", "Plumber", "HVACBusiness"]` with `areaServed` and `openingHoursSpecification`.

### 8. Expand Homepage & Core Service Content to Match Belgian SERP Intent (`Strategic`)
- **Why:** Current homepages have `299` (NL) / `321` (EN) words vs. `582–1,275` words for ranking competitors.
- **Action:** Expand `/` and `/en` to ~700–900 words with:
  - Belgian legal maintenance obligations (2-year gas boiler rule + mandatory **reinigings- en verbrandingsattest** for insurers/landlords)
  - Clear indicative pricing ranges (standard maintenance, 6% vs. 21% BTW rule for homes >10 years, repair call-out structure)
  - Supported Bulex model series (*Thema Condens*, *Isotwin Condens*, *GeniaAir*, *Magna Aqua*)

### 9. Build High-Intent Bulex Fault-Code Guides & Consolidate 10 Thin Legacy Advice Snippets (`Strategic`)
- **Action:**
  - Create dedicated, in-depth diagnostic pages for the highest-searched Bulex fault codes (**F28**, **F22**, **F75**, **F29**, **F20**) with safe homeowner checks (1.0–1.5 bar pressure, gas valve, single reset) + technician booking CTA.
  - Consolidate or expand the 10 short legacy advice snippets in `config/bulex/advice.ts` so every indexed blog URL has 600+ words of unique value.

### 10. Decide on French (`fr-BE`) Strategy (`Strategic`)
- **Why:** The brand is named **"Bulex Plombier"**, 19 of the profiled cities are in Brussels (~85% French-speaking), and top competitors (`technichauff.be`, `bulex.be`) rank in both `nl-BE` and `fr-BE`. Currently `/fr` 308-redirects to `/en`.
- **Action:** Either launch a proper `fr-BE` locale targeting Brussels & Wallonia (`plombier chauffagiste Bulex Bruxelles`), or reposition the site strictly for Flanders (`nl-BE`) + English-speaking expats (`en-BE`) and align branding accordingly.

---

## Safe Technical Fixes Available Right Now (Awaiting Your Approval)

If you approve, I can immediately implement and test these safe, reversible code changes:
1. **Gate programmatic city indexing** in `config/bulex/indexability.ts` so the 26 thin unprofiled city pairs (52 URLs with 13.7%–24.2% uniqueness) become `noindex, follow` and drop out of `sitemap.xml` (while staying accessible to users).
2. **Remove the `Accept-Language` `307` redirect** on `/` in `config/bulex/middleware.ts` so `/` always serves `200 OK` cleanly.
3. **Normalize root canonical & hreflang** trailing slash to match `sitemap.xml`.
4. **Update `tests/bulex.test.cjs`** and run the full test suite + production build to verify zero regressions.
