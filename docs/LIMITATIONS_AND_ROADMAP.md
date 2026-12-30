# Limitations, Open Items and Roadmap

An honest account of what the site does **not** do yet, what the business still needs to
confirm or supply, and a prioritised list of sensible next steps. Nothing here blocks the
current release for an online-only WhatsApp-ordered perfume-oil business.

---

## 1. Architectural constraints (by design)

| Constraint | Consequence | Why it is acceptable for now | How to change it later |
| --- | --- | --- | --- |
| **No backend / database** | No stock quantities, no order records, no customer accounts, no server-side price enforcement. Orders exist only as WhatsApp messages after the visitor sends them. | The business already sells conversationally on WhatsApp and confirms availability manually. | Add a small serverless API or BaaS; see §4. |
| **Client-side pricing, promo dates and visitor offer** | Prices, active promotions and visitor-discount eligibility/amount are computed from the visitor's device date and code. A device with a wrong clock or a manually set localStorage code could see the configured offer when it is not active; the business still confirms every order and total on WhatsApp. No wrong unit prices are shown. | Price changes are rare and announced; offer windows are known and every order is human-confirmed before payment. | Server-side pricing/coupon validation or pre-rendered per-campaign snapshots. |
| **No online payment** | Customers pay MTN/Orange Mobile Money after confirmation and send a screenshot on WhatsApp. | This is the business's actual process; no gateway integration exists for their accounts yet. | Payment provider / Mobile Money API with a backend and compliance work. |
| **Client-rendered SPA; static per-route meta** | Per-route OG tags/titles are static in the HTML shell for link scrapers (Google renders JS and uses the updated title; social scrapers mostly do not). GitHub Pages fallback deep links return HTTP 404 status while rendering via `404.html`; Cloudflare Workers returns HTTP 200 using Static Assets SPA fallback. | Acceptable for a local business site shared mainly via WhatsApp/TikTok/Google Business Profile; sitemap and meta on home are complete, and Cloudflare fixes deep-link status and mobile routing. | Add prerendering/SSG for per-route meta; custom domain. |
| **Content edited in git** | Changing a price, product, phone number or FAQ requires editing TypeScript files (via GitHub web editor or a developer) and waiting for a deploy (≈ 1–2 min). | Low change frequency (a few times a year) and build-time type safety outweigh CMS overhead. | Headless CMS (e.g. Sanity/Contentful/Decap) feeding the same typed shapes. |
| **No analytics or cookies** | The business gets no built-in traffic reports, conversion funnels or search-term data. | Privacy, speed and no consent banner. | Add privacy-friendly analytics (e.g. Plausible/Umami) or rely on TikTok/Google Business insights. |
| **English only, latin font subsets** | No French interface (Cameroon is bilingual) and no non-Latin glyphs. | The supplied business material and audience operate in English. | Add `i18next`/route-prefixed locales and extended font subsets. |
| **Static app shell + static JSON-LD** | `index.html` duplicates a few facts (phones, `sameAs`, priceRange) from `siteConfig`; they must be kept in sync manually. | Small and stable set of facts, documented in [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md). | Generate JSON-LD/meta from `siteConfig` in `postbuild.mjs`. |
| **Manual image pipeline** | Converting new photos to WebP and adding them to `IMAGES`/`assets/source-images` is a manual step. | 40 WebP assets are curated and documented (including founder/partner portraits in `assets/management/`). | Add an image optimisation script or let a CMS handle transforms. |
| **Modal focus management** | Menu, filter sheet and cart drawer lock scroll and close on Escape, but do not trap Tab focus or explicitly restore focus to the trigger. | Low risk for small overlays; keyboard users can still operate everything and close with Escape. | Add a focus-trap utility (or Radix/Headless UI dialog). |
| **No automated browser tests in CI** | Interactive browser QA was ad-hoc (raw CDP scripts outside the repo) and is not re-run on every PR; date-sensitive assertions are tied to December 2026. | Unit tests cover all pricing/promo/message logic; the site has no backend and few interactive paths. | Port the flows to Playwright with a mocked clock in CI. |

---

## 2. Items awaiting confirmation or input from S & N Fragrance World

These are collected from [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §5 and are the
highest-value follow-ups for accuracy.

| # | Item | Current state | Needed |
| --- | --- | --- | --- |
| 1 | **Product descriptions, families and notes** | Empty; neutral fallback “100% undiluted perfume oil, bottled in Cameroon.” Family/notes blocks hidden. | Real per-fragrance descriptions and top/middle/base notes from the business. Do not invent claims. |
| 2 | **Collections and mood/occasion tags** | Nine curated collections, editorial and provisional (ADR-014); every product is in `gifts` so that collection shows all 26. | Confirm names, membership, which appear on Home; or supply a simpler taxonomy. |
| 3 | **Popularity ranking and featured flags** | Editorial `popularity` values, 7 `featured: true` (Home shows top 4). | Update from real sales data. |
| 4 | **Product tints** | Editorial oil colours used by the illustrated fallback for 10 photo-less products. | Prefer real photos for those 10; keep tints only if illustrations remain. |
| 5 | **Product photos for 10 fragrances** | Illustrated fallback for: VS Sugar Baby, VS Pure Seduction, 212 VIP Women, 212 VIP Men, Hypnotic Poison, Gucci Rush Men, Nebras, Jo Malone Nectar Honey, Chanel No. 5, Musk Tahara. | Clean bottle/label photos in the same style as the existing 16. |
| 6 | **Facebook page URL** | Links to a Facebook search for “S&N Fragrance World” (no URL on flyers). | Real page URL → `siteConfig.social` and `index.html` `sameAs`. |
| 7 | **TikTok handle** | Normalised to `@sn_fragrance_world` (`&`/spaces invalid in URLs). | Confirm exact profile URL. |
| 8 | **WhatsApp ordering number** | `237652279222` (first number on flyers). | Confirm it is the WhatsApp line; update `contact.whatsappNumber` + display if not. |
| 9 | **Catalogue/brand disclaimer wording** | “Our perfume oils are named after the scent each one is matched to. S & N Fragrance World is not affiliated with the brands those names belong to.” | Confirm wording (or provide preferred legal text). |
| 10 | **Anniversary 4 × 3 ml deal** | Archived in the expired 12–20 Dec 2026 anniversary promotion (hidden since 21 Dec 2026); 5,000 FCFA was an anniversary-only deal and 3 ml is not a catalogue size, so it has no cart rule. | Confirm WhatsApp-only ordering for 3 ml, or add a 3 ml size/pack to the catalogue. |
| 11 | **Testimonials refresh** | Nine real Google reviews and the 4.9 / 26-review summary (captured 30 Dec 2026) are shown on Home with permission. | Periodically refresh `siteConfig.googleReviews` and add new permissioned reviews to `siteConfig.testimonials`. |
| 12 | **Partnership name/role and founder milestones** | Founder/partner writeups and portraits supplied and published on `/about#team`; founder date (12 Dec 2025) and figures (over 5,000 ml, more than 300 clients) quoted as supplied; partner name from portrait filename (matches Orange Money account), role “Business & Finance Partner”. | Confirm partner full name/role title, and that the founder milestones and “In just one year” wording are current and approved. |
| 13 | **Custom blends** | Dedicated `/custom-blends` request page (guided form, 30 ml/50 ml, live WhatsApp preview); still not a catalogue product and no price is quoted on the site. | Confirm sizes, request fields/wording and quote process on WhatsApp. |
| 14 | **Delivery and pickup terms** | Saturdays only; Buea 1,000 / out-of-town 1,500 FCFA; transport agencies; pickup at Moki's Garage Tue–Fri 9:00–4:00 PM, “Pickup point only — no walk-in store”. | Confirm fees, days and hours; edit `siteConfig.delivery`/`pickup`. |
| 15 | **Payment details** | Retail: MTN 683 315 497 (Sakwe Melvis) + merchant code `*126*4*802390*amount#`; Orange 692 358 645 (Yannick Bebongnchu). Wholesale flyer: MTN 652 279 222 (Moses Tumbu); Orange 699 466 539 (Manebo Daniel). | Confirm both sets are current and intended for their respective retail/wholesale contexts. |
| 16 | **50 ml price change** | 13,000 FCFA from 2026-12-01 (10,000 before retained in history). | Confirm effective date/price. |
| 17 | **Future promotions** | Both supplied promotions expired and hidden (anniversary 12–20 Dec 2026, gift 1–12 Dec 2026); no limited-time promotion is active as of 28 Dec 2026. | Add new campaigns to `promotions.ts` with dates before launch. |
| 18 | **FAQ, About copy and inquiry topics** | Written from flyer facts and business process. | Review tone and specifics. |
| 19 | **Email address** | None published (legacy placeholder removed). | Supply an email only if the business wants one shown. |
| 20 | **Review media and founder clip** | Reviews are shown as clean text cards; the supplied screenshots/review video are not embedded (owner controls/status bar, weight). The 10-second founder clip is held in `assets/video with founder.mp4` pending confirmation that it is the founder and cleared to publish. | Confirm whether to add the founder clip with a factual caption or a short spoken intro; no action needed for the review video. |
| 21 | **Starter-kit contents and resale figures** | Site uses Dec 2026 flyer contents/prices (Bronze 50,000; Silver 75,000; Gold 100,000) and computes suggested resale value/margin from the handwritten plan’s suggested unit prices (Bronze 86,000/36,000; Silver 138,000/63,000; Gold 182,000/82,000). The June 2026 handwritten plan has different Silver/Gold bottle counts and older stated totals (Silver 129,000/54,000; Gold 165,000/69,900). | Confirm final Silver/Gold contents, package prices, buying costs and profit figures; update `src/data/wholesale.ts` and `wholesale.test.ts`. |
| 22 | **Wholesale payment accounts** | MTN 652 279 222 (Moses Tumbu) and Orange 699 466 539 (Manebo Daniel) shown on `/wholesale` only, with a confirm-before-paying note and a link to retail payment details. | Confirm these are correct for wholesale/starter-kit payments and that publishing them is intended. |
| 23 | **Wholesale extra phone number** | `694 695 314` from the wholesale flyer listed in Contact/footer/JSON-LD alongside 652 279 222 and 680 244 748; all WhatsApp links still use `237652279222`. | Confirm the number is active and whether it is a WhatsApp ordering line. |
| 24 | **Wholesale delivery and oil-only orders** | Flyers state “Delivery Nationwide” with no fee/timing; “Without Bottles: Nozzle Bottles Are Available 100mls and 50mls” with no prices. Page routes both to WhatsApp. | Confirm wholesale delivery charges/timing and oil-only minimum quantities/prices, and whether 100 ml/50 ml nozzle bottles are sold separately. |
| 25 | **Website visitor offer (`SNWEB5`)** | A proposed configurable campaign is live in code: 5% off the retail perfume-oil subtotal after multi-buy savings, 1 Dec 2026 – 28 Feb 2027, excluding delivery, wholesale, starter kits and custom blends. Shown in the offer bar and `/offers#website-offer`; applied in drawer/mobile bar/order review/WhatsApp message. | Confirm whether to launch this offer, and its code, percentage, dates, exclusions and terms; edit `src/data/discounts.ts` (or set `featured: false` / remove the campaign). |

---

## 3. Known technical limitations worth fixing soon

1. **Static `index.html` metadata for non-home routes** — per-route `<title>`, meta
   description, canonical and `og:*`/`twitter:*` title/description/URL are correct after
   JS runs, but the served HTML shell for deep links still carries the home-page static
   values for social scrapers/non-JS crawlers. Prerendering or a small SSG would fix this
   and remove the HTTP 404-on-first-hit issue on GitHub Pages.
2. **`index.html` JSON-LD/meta duplicated from `siteConfig`** — generate at post-build to
   eliminate drift.
3. **Focus trap / focus restore** for overlays.
4. **Announce cart changes** to assistive tech (a polite live region when items are added).
5. **Playwright E2E in CI** with `page.clock` fixed dates, covering the 61 manual flows.
6. **Accessibility/performance audits in CI** — Lighthouse CI or axe-core, plus budget for
   JS/CSS/image sizes.
7. **Structured product data** — optional `Product`/`ItemList` JSON-LD without fake offers
   or ratings; could help product rich results once prices are stable enough.
8. **Sitemap `lastmod`** is the build date for every URL; per-route real modification dates
   would be more precise if the catalogue grows.
10. **Design/asset guardrails** — an automated check that every `IMAGES` entry exists in
   `public/` and every deployed product image is referenced could prevent manifest drift.
11. **Promotion scheduling ergonomics** — a failing test or build warning when two active
    promotions share the same `featuredRank` and both define conflicting cart rules for the
    same size would catch mistakes early.

---

## 4. Suggested roadmap

### Phase 1 — Content completion (no engineering blockers)

- Collect items 1–5, 6–10, 12–19 from §2 from the owner; update data files; add
  confirmations to [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).
- Replace the 10 illustrated products with real photos.
- Add future promotions before their start dates.

### Phase 2 — Hardening the current static site

- Generate JSON-LD/meta/sitemap details from `siteConfig`/`catalog.ts` in post-build.
- Port browser QA to Playwright in CI (fixed clock, sub-path build, deep links).
- Add focus trap and live-region announcements; run axe/Lighthouse and fix findings.
- Consider prerendering routes for ideal SEO/social previews.
- Custom domain `https://snfragranceworld.com/` is live with canonical Worker redirects;
  keep `src/lib/canonical.ts`, `SITE_URL`, DNS/routes and HTTPS verified after host changes.

### Phase 3 — Deeper commerce (only if business needs grow)

- **Lightweight order intake backend**: serverless function (Cloudflare Workers / Vercel
  / Netlify) + database to store order requests and optionally notify WhatsApp/SMS/email.
  Keep client pricing as a display aid but re-price on the server.
- **Headless CMS** for non-technical editing of products, prices, promotions, delivery,
  FAQ and testimonials, with scheduled publishing for campaigns.
- **Online payments**: Mobile Money aggregator (MTN/Orange Cameroun via a payment
  provider) once volume justifies fees and compliance; order status and payment proof
  tracking.
- **Accounts / order history** and stock flags (“in stock / low / made to order”).
- **French localisation** (and possibly Cameroon Pidgin/English copy review), currency
  formatting unchanged (FCFA).
- **Analytics & marketing**: privacy-friendly analytics, campaign links (UTM) from TikTok,
  Google Business Profile, and WhatsApp click tracking.

### Phase 4 — Scale and operational maturity

- CDN image transforms or AVIF/WebP responsive `srcset` generation at build.
- Automated visual regression snapshots for key pages.
- Uptime and broken-link monitoring; scheduled link/audit checks.
- Expand to physical pickup scheduling, delivery-zone selection with richer address input,
  and inventory-aware availability if the catalogue and order volume grow.

---

## 5. Maintenance quick reference

| Task | Where to look |
| --- | --- |
| Change a price / product / promotion | [CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md) |
| Change a phone, fee, FAQ or pickup/payment text | `src/data/config.ts` (+ duplicate facts in `index.html`); [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §6 |
| Add/replace a photo | [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md), `public/images/**`, `src/data/images.ts` |
| Deploy / rollback / custom domain | [DEPLOYMENT.md](DEPLOYMENT.md) |
| Run checks and manual QA | [TESTING_AND_QA.md](TESTING_AND_QA.md) |
| Review architecture and ADRs | [ARCHITECTURE.md](ARCHITECTURE.md), [DECISIONS.md](DECISIONS.md) |