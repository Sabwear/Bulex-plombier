# Full SEO Performance, Indexing Drop & Programmatic SEO Audit — `bulex-loodgieter.com`

**Date:** 27 November 2026  
**Scope:** `full-site` audit of `https://bulex-loodgieter.com` (including `/en`, `/`, `/robots.txt`, `/sitemap.xml`, programmatic service-area templates, middleware/routing, JSON-LD, git history, Google 2025–2026 Spam/Core update exposure, and Belgian competitor benchmarks).  
**Score confidence:** `Medium` (live HTTP, HTML, schema, programmatic uniqueness, git history, and 5 live competitors verified; Google Search Console index coverage/impressions and CrUX field CWV are unavailable in this session).

---

## A) Audit Summary

### Overall Directional Assessment
- **Technical Crawl Baseline:** **Good (76/100)** — Clean `200 OK` responses, valid `robots.txt`, valid `sitemap.xml` (180 URLs), reciprocal `nl-BE`/`en-BE`/`x-default` hreflang, valid JSON-LD syntax, and HSTS/security headers. Penalized by `Accept-Language` `307` redirect on canonical `/` (`Warning`, −5), `force-dynamic` / `Cache-Control: private, no-store` disabling edge caching (`Warning`, −5), and missing `LocalBusiness`/`Plumber` schema (`Warning`, −5).
- **Programmatic SEO Health:** **Critical (22/100)** — 90 city pages (50.0% of the 180-URL sitemap) were re-indexed in commit `ec0017c` (16 Nov 2026). 52 of those 90 pages (26 cities × 2 languages, including Antwerpen, Gent, Brugge, Leuven, Aalst, Kortrijk) have **13.7%–24.2% unique content**, failing the `<30%` hard-stop threshold and exceeding the 50-page location cap. High exposure to Google's **Scaled Content Abuse** and **Doorway Page** systems (including the 2025–2026 Spam & Core updates).
- **Content, E-E-A-T & Market Fit:** **Poor (38/100)** — Thin homepage copy (`299` words NL / `321` words EN vs. `582–1,275` words for top Belgian competitors), zero published reviews, no VAT/company registration number (`BE 0xxx`) or physical address, no Belgian legal certifications (G1/G2/CERGA, *reinigings- en verbrandingsattest*), and **no French (`/fr`) version** despite branding as "Bulex Plombier" in Belgium (`/fr` 308-redirects to `/en`).

### Top 3 Root Causes of Ranking / Indexing Drag
1. **Programmatic SEO Doorway-Page Bloat (Confirmed — Critical):** Commit `ec0017c` (16 Nov 2026) re-indexed all 45 cities × 2 languages = **90 location pages (50.0% of the sitemap)**. 52 of these pages have only **13.7%–24.2% unique content** (city name + postcode swapped into identical boilerplate). Under Google's 2024–2026 Scaled Content Abuse / Core updates, thin programmatic sections drag down whole-domain quality ("weakest-link effect").
2. **E-E-A-T, Local Trust & Language Deficit vs. Belgian Competitors (Confirmed — Critical):** Every top-ranking Belgian competitor displays a registered VAT/enterprise number, physical address, Belgian heating certifications (G1/G2/CERGA + legal *attest*), real reviews, pricing benchmarks, and `fr-BE` + `nl-BE` coverage. `bulex-loodgieter.com` currently shows 0 reviews, no VAT/address, no `Plumber`/`HVACBusiness` schema, thin homepages (`299`/`321` words), and redirects `/fr` -> `/en`.
3. **Automatic `Accept-Language` 307 Redirect on Canonical `/` + Uncached Dynamic SSR (Confirmed — Warning):** `config/bulex/middleware.ts:12` returns `HTTP/2 307 -> /en` when `Accept-Language` prefers English, conflicting with Google's international SEO guidelines for the canonical `nl-BE` / `x-default` root URL. Meanwhile, `export const dynamic = 'force-dynamic'` forces `Cache-Control: private, no-store` (`cf-cache-status: DYNAMIC`) on all pages.

### Top 3 Opportunities
1. **Prune/Noindex the 52 Thin City Pages Immediately (Quick Win):** Restore `isIndexableArea()` to index only genuinely differentiated regional hubs (or consolidate 45 cities into 5–10 strong provincial/regional hubs with ≥45% unique local data), cutting thin doorway bloat from 50% of the sitemap to <15%.
2. **Add Real Belgian E-E-A-T & LocalBusiness/Plumber Schema (Strategic):** Publish verified company name, VAT number (`BE 0xxx`), physical address, G1/G2/CERGA certifications, *reinigings- en verbrandingsattest* details, indicative pricing, and real Google reviews — then upgrade `Organization` JSON-LD to `Plumber` / `HVACBusiness`.
3. **Capture High-Intent Belgian Demand (`/fr` + Deep Bulex Fault-Code Guides) (Strategic):** Top competitors win non-brand traffic via dedicated French + Dutch pages (`nl-BE` + `fr-BE`) and deep Bulex error-code pages (`F28`, `F22`, `F75`) paired with transparent maintenance/repair pricing.

---

## B) Findings Table

| Area | Severity | Confidence | Finding | Evidence | Fix |
|---|---|---|---|---|---|
| **Programmatic SEO / Scaled Content** | 🔴 Critical | Confirmed | 90 programmatic city pages (50.0% of the 180-URL sitemap) fail uniqueness and volume quality gates, exposing the domain to Google's Scaled Content Abuse / Doorway Page demotion. | `sitemap.xml` has 180 `<loc>` entries: 45 NL (`/loodgieter/*`) + 45 EN (`/en/service-areas/*`) = 90 (50.0%). Only 19 Brussels communes exist in `data/communes-nl.json` and `config/bulex/geo-en.json`. Live crawl uniqueness on 6 EN city pages: `aalst` **13.7%**, `kortrijk` **13.7%**, `roeselare` **13.7%**, `antwerpen` **24.2%**, `gent` **24.2%**, `brussel` **41.0%**. Triggered by commit `ec0017c` (16 Nov 2026) overriding `config/bulex/indexability.ts`. | Set `noindex, follow` and exclude from `sitemap.xml` all city pages below 40% unique content (at minimum the 26 unprofiled pairs = 52 URLs), or consolidate into 6–10 deeply written provincial/regional hubs with verified local details. |
| **E-E-A-T & Local Trust** | 🔴 Critical | Confirmed | Missing core Belgian local business trust signals (VAT number, physical address, G1/G2/CERGA accreditation, real reviews) that 5/5 ranking competitors display. | Live inspect of `hkservice.be`, `onderhoudverwarmingsketels.be`, `facilitherm.be`, `technichauff.be`, `bulex.be`: 5/5 have VAT/company ID, certifications/legal attest info, and reviews. `bulex-loodgieter.com` has empty reviews state (`Testimonials.tsx`), no VAT/address in JSON-LD (`app/bulex/[locale]/[[...path]]/page.tsx:45`), and no certification numbers. | Publish verified legal entity name, BE VAT number, physical address, G1/G2/CERGA credentials, legal *attest* info, and real sourced customer reviews (with Google Business Profile link). |
| **Market / Language Architecture** | 🔴 Critical | Confirmed | No French (`/fr`) version on a Belgian heating/plumbing site branded **"Bulex Plombier"**; `/fr` permanently redirects to English. | `curl -I https://bulex-loodgieter.com/fr` returns `HTTP/2 308 -> /en` (`config/bulex/middleware.ts:13`). Competitors `technichauff.be` and `bulex.be` serve `nl-BE` + `fr-BE`. Brussels (19 of the site's 45 cities) and Wallonia are predominantly French-speaking. EN area pages also use Dutch city slugs/names (`/en/service-areas/brussel`, `antwerpen`, `luik`). | Evaluate adding a proper French (`fr-BE`) locale for Brussels/Wallonia, or refocus the domain strictly on Flanders (`nl-BE`) + Brussels expats (`en-BE`) and align brand naming/city names (`Brussels`, `Antwerp`, `Ghent`) on EN pages. |
| **Crawlability / Locale Redirect** | ⚠️ Warning | Confirmed | Canonical root `/` issues `HTTP/2 307` temporary redirect to `/en` when `Accept-Language: en` is sent. | `curl -I -H "Accept-Language: en-US,en;q=0.9" https://bulex-loodgieter.com/` -> `HTTP/2 307`, `location: /en`, `vary: Accept-Language, Cookie` (`config/bulex/middleware.ts:12`). Meanwhile `/` declares `canonical=https://bulex-loodgieter.com` and `hreflang="x-default"`. | Remove the automatic `307` `Accept-Language` redirect on `/`. Always serve Dutch (`200 OK`) on `/` and rely on `hreflang` + a visible language switcher banner/toggle for English users. |
| **On-Page Content Depth** | ⚠️ Warning | Confirmed | Homepages are thin (`299` words NL / `321` words EN), trailing top Belgian competitors by 2×–4×. | Live `<main>` word count: `/` = **299 words**, `/en` = **321 words**. Competitors: `hkservice.be` (582), `onderhoudverwarmingsketels.be` (636), `facilitherm.be` (842), `technichauff.be` (1,156), `bulex.be` (1,275). | Expand `/` and `/en` to 650–900 helpful words covering Belgian maintenance obligations (2-year gas boiler rule + *reinigings-/verbrandingsattest*), Bulex model families, indicative pricing ranges, and emergency fault-code troubleshooting. |
| **Structured Data (Schema)** | ⚠️ Warning | Confirmed | JSON-LD uses generic `Organization` instead of `Plumber` / `HVACBusiness` (`LocalBusiness` subtype) and lacks `areaServed` / `address`. | Live JSON-LD on `/` and `/en` emits only `['Organization', 'WebSite']` (`page.tsx:44-54`). Ranking competitors `hkservice.be` and `technichauff.be` emit `LocalBusiness` / `Plumber`. | Upgrade `Organization` to `["LocalBusiness", "Plumber", "HVACBusiness"]` once verified address, opening hours, and `areaServed` are confirmed by the business owner. |
| **Caching / TTFB & Crawl Efficiency** | ⚠️ Warning | Confirmed | All public pages are forced dynamic (`force-dynamic`) with `Cache-Control: private, no-store`, bypassing Cloudflare edge caching. | `app/bulex/[locale]/[[...path]]/page.tsx:35` (`export const dynamic='force-dynamic'`). Live headers on `/`, `/en`, `/sitemap.xml`: `cache-control: private, no-store`, `cf-cache-status: DYNAMIC`. | Switch static/editorial/service routes to ISR (`revalidate = 3600`) or `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400` after removing cookie/Accept-Language root redirect. |
| **Canonical / Sitemap Consistency** | ⚠️ Warning | Confirmed | Minor trailing-slash mismatch on root URL between `sitemap.xml` and HTML `<link rel="canonical">` / `hreflang`. | `sitemap.xml` lists `https://bulex-loodgieter.com/` (trailing slash), whereas HTML `<link rel="canonical">` and `hreflang` on `/` and `/en` output `https://bulex-loodgieter.com` (no trailing slash). | Normalize root canonical and `hreflang` to `https://bulex-loodgieter.com/` so XML sitemap and HTML head match character-for-character. |
| **Legacy Advice Snippets** | ⚠️ Warning | Confirmed | 10 legacy advice snippets per language remain short/thin compared to full blog articles. | Confirmed in `qa/seo-improvements.md` and `page.tsx:69-70` (legacy `getAdvice` items without `blogPost` render a single short body paragraph + boilerplate). | Consolidate overlapping short advice pages into comprehensive hub guides (with `301` redirects from merged slugs) or expand each to 600+ words of original diagnostic detail. |
| **Redirects & HTTPS** | ✅ Pass | Confirmed | HTTP→HTTPS and `www`→apex redirects work cleanly (`301`), and `/nl`→`/` uses `308`. | `http://bulex-loodgieter.com` -> `301` -> `https://bulex-loodgieter.com/` (`200`); `https://www.bulex-loodgieter.com` -> `301` -> `https://bulex-loodgieter.com/` (`200`). (`http://www` has a 2-hop chain `http://www` -> `https://www` -> `https://apex`, minor). | Optional: collapse `http://www` directly to `https://bulex-loodgieter.com/` in a single Cloudflare Redirect Rule. |
| **Robots.txt & Indexability** | ✅ Pass | Confirmed | `robots.txt` returns `200 OK`, allows `/` and public assets, blocks `/bulex/nl`, `/bulex/en`, `/api/`, and references `sitemap.xml`. No `noindex` leak on core pages. | Live `https://bulex-loodgieter.com/robots.txt` verified `200 OK`; all checked core pages have `<meta name="robots" content="index, follow">` and no `X-Robots-Tag: noindex`. | Keep as-is; optionally remove Yandex-only `Host:` directive if not targeting Yandex. |
| **Cloudflare WAF / Bot Fight Mode** | ℹ️ Info | Confirmed | Spoofing `Googlebot/2.1` from a non-Google IP returns `HTTP/2 403` (`server: cloudflare`), which is expected Verified Bot spoof protection. | Live curl with `Googlebot/2.1` UA returned `403`, while Chrome UA returned `200 OK` on all URLs. | Verify in Cloudflare Dashboard → Security → Events that **real** verified `Googlebot` and `Google-InspectionTool` requests are `Allowed` (0% 403/Challenge rate). |

---

## C) Deep Dive: Programmatic SEO & Google 2025–2026 Updates

### Your Question: Does the Programmatic SEO Help or Look Like Spam?
**Verdict: Right now, it is actively hurting you and looks like textbook Doorway Page / Scaled Content Abuse to Google's 2025–2026 algorithms.**

#### 1. What Google's 2025–2026 Updates Enforce
- **Scaled Content Abuse Policy** (introduced March 2024; heavily escalated via **June 2025 manual actions**, **August 2025 SpamBrain update**, and **2026 Spam & Core Updates** in March, May, June, August, September, and November 2026): targets mass-generated pages created primarily to manipulate rankings without original, location-specific value.
- **Classic trigger Google explicitly penalizes:** *"Mass-producing thin location pages ('plumber in [city]') with identical copy and swapped-out city names where no unique local data or real local presence exists."*
- **The Site-Wide "Weakest-Link" Effect:** Google's core quality systems evaluate helpfulness at the **domain level**. When **50% of your sitemap (90 of 180 URLs)** consists of repetitive thin location pages, those low-value pages dilute crawl budget and pull down the ranking trust of your **entire site** — including your homepage and service pages.

#### 2. Measured Evidence on `bulex-loodgieter.com`
| City Page (EN Live Sample) | Has `geo-en.json` Profile? | Total Main Words | Unique Sentence Words | Measured Unique % | Quality Gate (`≥40%` pass, `<30%` hard stop) |
|---|---|---|---|---|---|
| `/en/service-areas/brussel` | Yes (1 of 19) | 402 | 165 | **41.0%** | ⚠️ Borderline Pass |
| `/en/service-areas/antwerpen` | **No** | 347 | 84 | **24.2%** | 🔴 **FAIL (Hard Stop)** |
| `/en/service-areas/gent` | **No** | 347 | 84 | **24.2%** | 🔴 **FAIL (Hard Stop)** |
| `/en/service-areas/aalst` | **No** | 342 | 47 | **13.7%** | 🔴 **FAIL (Hard Stop)** |
| `/en/service-areas/kortrijk` | **No** | 342 | 47 | **13.7%** | 🔴 **FAIL (Hard Stop)** |
| `/en/service-areas/roeselare` | **No** | 342 | 47 | **13.7%** | 🔴 **FAIL (Hard Stop)** |

- **Volume violation:** 90 location pages exceeds both the `30+` warning and `50+` hard-stop limits.
- **Boilerplate ratio:** On the 26 unprofiled cities (52 URLs across NL+EN), **76%–86% of the `<main>` text is identical template boilerplate** (same intro sentence with swapped city/postcode, same generic paragraph, same services list, same FAQ block).
- **Timeline match:** Commit `a684ca7` (16 Nov 2026) originally noindexed those 26 thin pairs, but commit `ec0017c` (later on 16 Nov 2026) reversed that safeguard and submitted all 90 location pages to Google.

---

## D) Competitor Analysis — What Top Belgian Competitors Do to Rank Higher

Live inspection of 5 ranking Belgian competitors across NL & FR Bulex/heating SERPs (`bulex loodgieter herstelling onderhoud belgie`, `plombier chauffagiste bulex bruxelles`, `bulex foutcode F28 F22 F75`):

| Signal | `bulex.be` | `technichauff.be` | `hkservice.be` | `onderhoudverwarmingsketels.be` | `facilitherm.be` | **`bulex-loodgieter.com` (Current)** |
|---|---|---|---|---|---|---|
| **Homepage Word Count** | 1,275 | 1,156 | 582 | 636 | 842 | **299 (NL) / 321 (EN)** |
| **Schema Types** | `Organization` | `LocalBusiness`, `Plumber` | `LocalBusiness`, `WebSite`, `BreadcrumbList` | None | `Organization`, `WebPage`, `BreadcrumbList` | `Organization`, `WebSite` |
| **Languages (`hreflang`)** | `nl-BE`, `fr-BE` | `nl-BE`, `fr-BE` | NL | NL | FR | `nl-BE`, `en-BE` (**No FR**) |
| **VAT / Company ID** | Yes | Yes | Yes | Yes | Yes | **Missing** |
| **Certifications & Legal Attest** | Yes | Yes | Yes | Yes | Yes | **Missing** |
| **Customer Reviews** | Yes | Yes | Yes | Yes | Yes | **0 (Empty State)** |
| **Pricing Transparency** | Reference | Yes | No | Yes (€110–€150) | No | **Missing** |

### Key Competitor Playbooks You Can Adopt
1. **Belgian Legal Authority Content:** Top competitors rank for *onderhoud / entretien* by explicitly answering Belgian regional law: **2-year mandatory gas boiler maintenance** (Flanders/Brussels/Wallonia), mandatory **reinigings- en verbrandingsattest** (cleaning & combustion certificate) for insurance/landlords, and **G1/G2/CERGA** technician certification.
2. **Transparent Indicative Pricing:** Competitors capture high-converting clicks with clear ranges (e.g., periodic gas boiler maintenance ~€110–€150 excl. BTW; 6% BTW for homes >10 years vs. 21%; call-out + hourly repair fee).
3. **High-Intent Bulex Fault-Code Pages:** Sites like `servicetechnicbelgium.be`, `verwarmingbros.be`, `heat-me.be`, and `goegekeurd.be` rank specifically for **Bulex F28, F22, F75** with dedicated troubleshooting steps (what the homeowner can safely check—gas valve, 1.0–1.5 bar water pressure, single reset—and when to call a certified technician).
4. **Focused Regional Authority Instead of 90 Thin Pages:** `hkservice.be` focuses tightly on *Provincie Antwerpen*; `technichauff.be` focuses on *Bruxelles* with deep 1,156-word copy + `LocalBusiness`/`Plumber` schema + bilingual `fr-BE`/`nl-BE`. Neither bloats their sitemap with 90 thin nationwide doorway pages.

---

## E) Git History Review (Last 20 Commits)

Recent commits (`16d7e32` back to `56f5cf2`, 16–18 Nov 2026):
- `ec0017c` (2026-11-16): **Re-enabled indexing for all 45×2 = 90 programmatic service areas** in `config/bulex/indexability.ts` — **primary technical/content regression risk**.
- `a684ca7` (2026-11-16): Fixed `robots.ts` image blocking, removed fake reviews, added `Organization` schema. (Positive.)
- `489bc4c` (2026-11-16): Fixed Cloudflare email-obfuscation 404 via `EmailLink.tsx`. (Positive.)
- `14c7d8c` & `d032056` (2026-11-16): Hero `fetchPriority=high`, footer tap targets, `llms.txt` alignment. (Positive.)
- `0966383` (2026-11-17): Added XSL sitemap view + unique generated blog covers. (Neutral/Positive.)
- `35b0cfa` (2026-11-18): Added Google Ads phone conversion snippet. (Neutral; monitor INP/JS overhead.)
- `f55945f` & `710f5cb` (2026-11-18): Favicon & cookie banner dismissal. (Neutral.)

---

## F) Unknowns & Environment Limitations

1. **Google Search Console Data:** Index coverage ("Crawled – currently not indexed" vs. "Discovered – currently not indexed"), manual actions, and query-level click/impression drops require checking GSC directly.
2. **Core Web Vitals (Field CrUX / PageSpeed):** Bundled Python scripts failed locally due to missing `requests`/`beautifulsoup4` in system Python; stdlib Python verification was used for live HTTP/HTML/schema/uniqueness checks. Prior lab mobile run (16 Nov 2026) recorded 98 Performance / 2.3s LCP / 0 CLS / 90ms TBT, with insufficient field CrUX data.
3. **Cloudflare Security Logs:** Confirm in Cloudflare Dashboard that verified Googlebot is never challenged or blocked by Bot Fight Mode / WAF rules.
4. **Backlink Profile & Google Business Profile (GBP):** External backlink toxicity, domain history (previous Vaillant site migration noted in `BULEX-MIGRATION.md` and `middleware.ts`), and GBP suspension/verification status cannot be measured from the repo alone.

---

*See [`ACTION-PLAN.md`](./ACTION-PLAN.md) for the prioritized, step-by-step remediation roadmap.*
