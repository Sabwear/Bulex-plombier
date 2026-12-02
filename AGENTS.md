# Project SEO & Duplication Rules (`AGENTS.md`)

Follow these hard rules whenever maintaining this project or duplicating it for a new brand/domain. They prevent Google Scaled Content Abuse penalties, indexing drops, brand leaks, and local SEO gaps.

---

## 1. Programmatic SEO & Location Page Safeguards (Hard Rules)
- **Never bulk-index thin city/location pages.** Every indexed location page must have **≥40% unique main-content text** (excluding header/footer/nav, including template boilerplate). Pages below 30% uniqueness are a hard stop.
- **Keep indexed location pages bounded:** warn at 30+ pages per locale; never exceed 50 indexed location pages without genuine local differentiation.
- **Gate indexability in `config/*/indexability.ts`:**
  - Unprofiled cities stay accessible to users with `<meta name="robots" content="noindex, follow">` and are **excluded from `sitemap.xml`**.
  - Never override the indexability gate to "index all cities" unless unique local profiles are written first.
- **No mad-libs templates:** swapping only city name and postcode into identical copy triggers Google's Scaled Content Abuse / Doorway Page filters and drags down the entire domain.

## 2. Routing, Multilingual (`hreflang`) & Crawlability
- **Never auto-redirect `/` by `Accept-Language` or IP** (no `307` redirect on the canonical root). Always return `200 OK` on `/` and let users switch language via the header switcher + `hreflang`.
- **Match Belgian market languages:** include `nl-BE`, `fr-BE`, and `en-BE` (plus `x-default`) when serving Belgium/Brussels. Never redirect `/fr` to `/en` on a Belgian service site.
- **Reciprocal `hreflang` & canonical alignment:** every URL in `sitemap.xml` must return `200 OK`, have a self-referencing canonical matching its exact `sitemap.xml` URL (including root trailing slash), and link reciprocally to all sibling locales.
- **Localize city display names:** show `Brussels`/`Antwerp`/`Ghent` in EN, `Bruxelles`/`Anvers`/`Gand` in FR, and `Brussel`/`Antwerpen`/`Gent` in NL.
- **`robots.txt`:** block internal rewrite routes (`/bulex/nl`, `/bulex/en`, `/bulex/fr`, `/api/`) only. Never block `/bulex/` or public image/asset folders.
- **Cloudflare:** wrap `mailto:` links in `<!--email_off-->...<!--/email_off-->` (`EmailLink`) so Scrape Shield does not create broken `/cdn-cgi/l/email-protection` links.

## 3. E-E-A-T, Structured Data & Competitor Baseline
- **Never fabricate trust data:** never invent reviews, star ratings, street addresses, VAT numbers, or certification IDs.
- **Reviews via Markdown (`content/reviews.md`):** render only real reviews with valid `https://` source links; otherwise render an honest empty state.
- **VAT & company identity:** use env vars (`BULEX_VAT_NUMBER` / `BULEX_COMPANY_NUMBER`, `BULEX_COMPANY_NAME`, `BULEX_COMPANY_ADDRESS`). Show a clear placeholder in UI/legal pages until provided, but **never emit placeholder strings in JSON-LD** (`vatID`/`address` only when real).
- **Schema (`JSON-LD` only):** use `["LocalBusiness", "<TradeSubtype>"]` (e.g., `Plumber`, `HVACBusiness`) + `WebSite` + `BreadcrumbList` + `Service` / `BlogPosting`. Never use deprecated `HowTo` or restricted `FAQPage` schema on commercial sites.
- **Homepage & authority depth:** keep homepages **≥600 words** per locale covering:
  1. Local legal obligations (e.g., Belgium's 2-year gas boiler maintenance rule + official cleaning/combustion certificate).
  2. Transparent indicative pricing ranges (clearly labeled indicative, plus 6% vs. 21% VAT context).
  3. Brand-specific fault codes / troubleshooting guides and supported appliance series.

## 4. Mandatory Duplication Checklist (When Cloning for a New Brand/Domain)
Before launching a duplicated project, complete every item:
1. **Zero old-brand leaks:** grep the entire repo for the previous brand name, domain, phone number, email, Google Ads ID (`AW-...`), and old product/fault-code references. Replace all of them.
2. **Rewrite copy & assets:** do not publish identical copy or recycled blog/hero copy across two live domains (cross-domain duplicate content hurts both sites).
3. **Clean legacy redirects:** remove old-brand URL redirects from `next.config.ts` and `middleware.ts` that do not belong to the new domain.
4. **Reset `content/reviews.md` & `.env`:** clear previous business reviews, phone/WhatsApp numbers, SMTP credentials, and `GOOGLE_SITE_VERIFICATION` / `GOOGLE_ADS_ID`.
5. **Update `public/llms.txt` & dynamic `/llms.txt`:** point both to the new domain and active locales.
6. **Pre-launch verification gate:**
   - Run `node --test tests/*.test.cjs` (all passing).
   - Run `npm run build` (clean TypeScript + production build).
   - Verify live `robots.txt`, `sitemap.xml` (no thin/noindex URLs, 0 redirects), canonical/`hreflang` agreement, and Cloudflare Security Events (0% blocks on verified Googlebot).
   - Submit the new `sitemap.xml` in Google Search Console.
