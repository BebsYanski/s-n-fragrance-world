# Software Requirements Specification (SRS)

**S & N Fragrance World — Online Storefront**

| Field | Value |
| --- | --- |
| Document version | 1.4 |
| Status | Baseline (as-built) |
| Date | 30 December 2026 |
| System | S & N Fragrance World website (`https://snfragranceworld.com/`; legacy Workers URL redirects; fallback `https://bebsyanski.github.io/s-n-fragrance-world/`) |
| Repository | `BebsYanski/s-n-fragrance-world` |
| Owner | S & N Fragrance World, Buea, Cameroon |
| Prepared by | Engineering (rebuild of the Magic Patterns export) |

## Revision history

| Version | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-17 | Initial baseline covering the rebuilt static storefront, catalogue, pricing engine, WhatsApp ordering flow and automated deployment. |
| 1.1 | 2026-12-28 | Cloudflare Workers Static Assets recorded as primary host; added wholesale price list, reseller starter kits, suggested resale plan, wholesale payment/contact details, new flyer images and updated verification/appendices. |
| 1.2 | 2026-12-30 | Custom domain `https://snfragranceworld.com/` and Worker canonical redirects; founder/partner profiles and portraits on `/about#team` with Home teaser and JSON-LD; route-aware canonical/meta; sitemap corrected to 34 canonical URLs. |
| 1.3 | 2026-12-30 | Persistent site-wide WhatsApp action, restrained micro-interactions, configurable website visitor offer (`SNWEB5`, proposed terms pending confirmation) and `/custom-blends` request page with WhatsApp hand-off; sitemap now 35 canonical URLs. |
| 1.4 | 2026-12-30 | Nine real Google reviews (with permission) and the 4.9 / 26-review summary added to Home from the business's screenshots; supplied review video and founder clip evaluated and documented as not embedded. |
| 1.5 | 2026-12-30 | Paused the unconfirmed visitor offer; desktop navigation simplified and the React hero-image priority warning removed. |

---

## 1. Introduction

### 1.1 Purpose

This document specifies the requirements for the S & N Fragrance World website: a public,
responsive, static single-page application that presents the business's perfume-oil
catalogue, prices, promotions, delivery and payment information, and lets a customer
assemble an order and send it to the business on WhatsApp.

It is written for:

- **The business owner** — to confirm that the site says and does what the business needs.
- **Developers and maintainers** — as the requirements baseline for changes and tests.
- **Reviewers and testers** — to trace each implemented behaviour to a requirement and its verification.

### 1.2 Scope

**In scope**

- Marketing and catalogue website for an online-only perfume-oil business:
  - Home, Shop, Product detail, Collections, Sizes & Prices, Special Offers, Custom Blends, Wholesale & Starter Kits, About, Contact and Order Review pages.
  - 26 fragrance products across three audiences (women, men, unisex), six bottle sizes (6 ml, 10 ml, 15 ml, 20 ml, 30 ml, 50 ml).
  - Date-driven pricing and promotions, standing multi-buy bundles, automatic cheapest-combination pricing in the order selection.
  - A client-side “order selection” persisted in the browser, an order review form (delivery or pickup) with validation, a message preview, and a pre-filled WhatsApp order message.
  - A configurable, date-driven website visitor discount applied to the retail perfume-oil subtotal after multi-buy savings, with claim/dismiss persistence and inclusion in the WhatsApp message.
  - A guided custom-blend request form (30 ml/50 ml) that builds a pre-filled WhatsApp request without a backend.
  - A persistent WhatsApp action and restrained micro-interactions that respect `prefers-reduced-motion`.
  - Business information: contact channels, Google review link, Saturday delivery zones and fees, Buea pickup point, MTN Mobile Money and Orange Money payment details, FAQ, plus wholesale perfume-oil price list, Bronze/Silver/Gold reseller starter kits, suggested resale prices and wholesale payment/delivery notes.
  - SEO metadata, structured data, sitemap and robots file; Cloudflare Workers SPA routing and GitHub Pages fallback.
  - Automated quality checks and deployment to Cloudflare Workers (primary) and GitHub Pages (fallback).

**Out of scope (v1.0)**

- Online payment processing or payment gateway integration.
- Server-side order storage, customer accounts, authentication or an admin dashboard.
- Real-time stock/inventory management or checkout reservation.
- A content management system (content lives in version-controlled data modules).
- Email sending, newsletters or transactional notifications.
- Multi-language support (site copy is English only).
- Native mobile applications.

### 1.3 Definitions and acronyms

| Term | Meaning |
| --- | --- |
| **Order selection** (cart) | The set of fragrance/size/quantity lines a visitor has chosen, held in the browser and turned into a WhatsApp message. It is not a paid order and does not reserve stock. |
| **Audience** | The customer group a fragrance is presented for: `women` (“For Her”), `men` (“For Him”) or `unisex`. |
| **Collection** | A merchandising browsing category. Audience collections (`for-her`, `for-him`, `unisex`), occasion collections (`everyday`, `special-occasions`, `gifts`) and mood collections (`fresh-clean`, `sweet-sensual`, `bold-intense`). |
| **Multi-buy** | A standing price for a quantity of bottles of the same size, mixable across fragrances (e.g. any 3 × 6 ml for 5,000 FCFA). |
| **Wholesale price list** | Minimum perfume-oil order quantities with bottles (12 × 3 ml for 6,000 FCFA, 12 × 6 ml for 18,000, 10 × 10 ml for 20,000, 6 × 15 ml for 18,000) and the note that 100 ml/50 ml nozzle bottles are available without bottles via WhatsApp. |
| **Starter kit** | A reseller package (Bronze 50,000; Silver 75,000; Gold 100,000 FCFA) containing a mix of bottle sizes, supplied by S & N; ordered via WhatsApp, not through the retail cart. |
| **Promotion** | A time-limited offer with an inclusive `startDate`–`endDate` range. It may carry a `cartRule` that is applied automatically while active. |
| **Visitor discount** | A configurable, date-driven website offer code (`src/data/discounts.ts`) applied by the visitor to the retail perfume-oil subtotal after multi-buy savings. It never discounts delivery, wholesale orders, starter kits or custom blends. |
| **Pickup point** | Moki's Garage, Buea — a collection point available Tuesday–Friday, 9:00 AM–4:00 PM. **Not a store**; the business is online-only. |
| **FCFA / XAF** | Central African CFA franc, the currency of Cameroon. All prices are whole FCFA amounts. |
| **SPA** | Single-page application. |
| **WhatsApp deep link** | A `https://wa.me/<number>?text=<url-encoded message>` link that opens WhatsApp with a pre-filled message. |
| **Public site URL** | The deployed base URL, e.g. `https://bebsyanski.github.io/s-n-fragrance-world/`. |
| **Base path** | The URL path prefix the SPA is served under, e.g. `/s-n-fragrance-world/` on GitHub Pages project sites, or `/` for a root/custom domain. |

### 1.4 References

- Business source material: 87 archived files in `assets/source-images/` — 84 original business photographs/flyers plus 2 wholesale flyer images and the handwritten `Starter Kit.pdf` selling plan, recompressed for Git transport (transcribed in [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md)).
- [ARCHITECTURE.md](ARCHITECTURE.md), [DECISIONS.md](DECISIONS.md), [CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md), [DEPLOYMENT.md](DEPLOYMENT.md), [TESTING_AND_QA.md](TESTING_AND_QA.md), [ACCESSIBILITY_AND_SEO.md](ACCESSIBILITY_AND_SEO.md), [AUDIT_AND_MIGRATION.md](AUDIT_AND_MIGRATION.md), [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md).
- Google review link supplied by the business: <https://g.page/r/CdPXeaIeL9g_EBM/review>.
- Google review screenshots supplied by the business on 30 Dec 2026 in [`assets/reviews/`](../assets/reviews/) (permission granted for website use), the accompanying review screen recording, and the supplied founder clip [`assets/video with founder.mp4`](../assets/video%20with%20founder.mp4); see [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).

### 1.5 Document overview

Section 2 gives the product context. Section 3 states business rules. Section 4 lists
functional requirements by capability. Section 5 covers data. Section 6 covers external
interfaces. Section 7 lists non-functional requirements. Section 8 contains use cases and
user stories. Section 9 traces requirements to tests. Sections 10–11 cover constraints,
risks and future work.

---

## 2. Overall description

### 2.1 Product perspective

S & N Fragrance World is an **online-only** fragrance business in Buea, South-West
Region, Cameroon. It sells 100% undiluted perfume oil, bottled in Cameroon, in 6–50 ml
bottles, and also prepares custom blends on request (30 ml and 50 ml). It also sells
perfume oil wholesale (minimum order with bottles from 12 pieces) and offers Bronze,
Silver and Gold reseller starter kits with suggested resale prices. The business has no
walk-in shop. Orders are agreed conversationally on WhatsApp; payment is by Mobile Money
after confirmation; retail deliveries go out on Saturdays only, while wholesale orders
are delivered nationwide from Buea with timing/cost confirmed on WhatsApp.

The website replaces a Magic Patterns design export that was not a working multi-page
application. It is the business's public storefront and the entry point to the WhatsApp
ordering conversation. It deliberately has **no backend**: all catalogue and business
data is compiled into the static bundle, the order selection lives in the visitor's
browser, and the final order is handed to WhatsApp.

```
Visitor ──► Static SPA (Cloudflare Workers; GitHub Pages fallback)
              │  catalogue, prices, promotions, wholesale kits, business info
              │  order selection in localStorage
              ▼
        WhatsApp deep link (wa.me/237652279222)
              │  pre-filled itemised order message
              ▼
        S & N on WhatsApp ──► confirms availability ──► Mobile Money payment ──► Saturday delivery / pickup
```

### 2.2 Product functions (summary)

1. Present the brand and catalogue on a responsive marketing home page.
2. Let visitors browse, search, filter and sort 26 fragrances, with shareable URL state.
3. Show each fragrance with photograph (or illustrated bottle fallback), size options, live prices, multi-buy hints, and ordering actions.
4. Present curated collections, a complete price list, active offers, the brand story, and delivery/payment/FAQ information.
5. Present wholesale perfume-oil prices, reseller starter kits, suggested resale prices and wholesale payment/delivery notes, with WhatsApp enquiry links.
6. Maintain an order selection across pages and browser reloads, price it correctly using multi-buy and active promotional rules, and show savings.
7. Collect delivery/pickup details, validate them, preview the order message, open WhatsApp with the message, and show a post-send state.
8. Surface the business's Google review link, WhatsApp contact, phone numbers and social profiles.
9. Expose accurate page titles/descriptions, structured data, sitemap and robots file for search engines.
10. Be automatically verified, built and deployed on every push to `main`.

### 2.3 User classes and characteristics

| User class | Description | Primary needs |
| --- | --- | --- |
| **Shopper (mobile-first)** | Customer in Cameroon browsing on a smartphone, often arriving from WhatsApp status, TikTok or Google. | Fast pages, clear prices in FCFA, easy size choice, obvious way to order on WhatsApp. |
| **Returning visitor** | Someone who added items earlier and returns to finish. | Order selection still present; quick path to review and send. |
| **Gift buyer** | Shopper choosing for someone else. | Gift collection, occasions, price ranges, delivery outside Buea. |
| **Reseller / wholesaler** | Shop owner, salon or online seller buying oils in bulk or starting with a starter kit. | Clear wholesale minimums and prices, starter-kit contents, suggested resale prices and a quick WhatsApp enquiry path. |
| **Business owner / operator** | S & N staff maintaining content and answering WhatsApp orders. | Easy content edits, correct prices/promotions, clear order messages, no broken site. |
| **Maintainer / developer** | Person changing code or deploying. | Documented architecture, reproducible build, automated checks. |

### 2.4 Operating environment

- **Client:** modern evergreen browsers on mobile and desktop (Chrome, Safari, Firefox, Edge; iOS Safari and Android Chrome). JavaScript is required for the catalogue; a `<noscript>` fallback gives WhatsApp and phone contacts.
- **Hosting:** Cloudflare Workers with Static Assets via Workers Builds (primary, HTTPS at the domain root); GitHub Pages as fallback (HTTPS, project sub-path).
- **Build:** Node.js ≥ 22.18, npm; Vite 8; Cloudflare Workers Builds or Linux runners in GitHub Actions.
- **Devices:** designed from 360 px mobile up to wide desktop (container max-width 1320 px + full-bleed hero/gallery elements).
- **Connectivity:** the site itself needs only static asset requests (one HTML, one JS bundle, one CSS file, WebP images, self-hosted font files). WhatsApp is opened only when the visitor taps an order/chat button.

### 2.5 Constraints

- **CON-1:** Must remain deployable as a purely static site on Cloudflare Workers Static Assets and GitHub Pages (no server runtime, database or runtime secrets).
- **CON-2:** Must work under a sub-path (`/s-n-fragrance-world/`) as well as at `/`.
- **CON-3:** All business facts, prices, wholesale offers, photographs and brand assets must come from the business's own supplied material; no invented claims, testimonials, founding history or contact details.
- **CON-4:** Dates and promotions must evaluate against the visitor's live date; expired promotions must disappear automatically.
- **CON-5:** The business is online-only: no page may present the pickup point as a shop or walk-in store.
- **CON-6:** No third-party runtime requests (fonts self-hosted, no analytics, no embedded trackers).
- **CON-7:** npm dependency audit must report zero known vulnerabilities.
- **CON-8:** Currency is FCFA; copy is English (Cameroon usage).

### 2.6 Assumptions and dependencies

- **A-1:** WhatsApp number `+237 652 279 222` (`237652279222`) is the ordering line printed on flyers.
- **A-2:** Prices, sizes, multi-buy offers, promotion dates, wholesale tiers and starter-kit details in `src/data/` reflect the business's supplied flyers and selling plan as of 28 December 2026.
- **A-2a:** The December 2026 starter-kit flyer is authoritative for current package contents and prices; the handwritten `Starter Kit.pdf` is used for suggested unit resale prices. The business will confirm final Silver/Gold contents and figures (see [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §1.1 and §5).
- **A-3:** The 50 ml price change to 13,000 FCFA dated `2026-12-01` is effective from that date.
- **A-4:** The visitor's device clock is reasonably accurate; it drives promotion and price-date evaluation.
- **A-5:** Cloudflare Workers Builds (connected to `BebsYanski/s-n-fragrance-world`) and GitHub Actions/Pages are available for deployment; `SITE_URL` is kept equal to the live Worker/custom-domain URL.
- **A-6:** The business will confirm items listed in [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md) (e.g. product notes, social URLs, collection names) and supply edits as needed.

---

## 3. Business rules

| ID | Rule |
| --- | --- |
| **BR-01** | S & N Fragrance World is an online boutique. The pickup at Moki's Garage, Buea is a **pickup point only**; there is no walk-in store. Wording must never imply a shop. |
| **BR-02** | All perfume oils are 100% undiluted, bottled in Cameroon. Product copy must not claim affiliation with the brands whose fragrance names are referenced; the catalogue notice is shown in the footer and on product pages. |
| **BR-03** | Prices are per single bottle, in FCFA: 6 ml 2,000; 10 ml 3,000; 15 ml 4,000; 20 ml 5,000; 30 ml 8,000; 50 ml 13,000 (from 2026-12-01; 10,000 before). |
| **BR-04** | A price entry has an effective-from date. The active price is the entry with the latest `from` date not after today. |
| **BR-05** | Standing multi-buy prices: any 3 × 6 ml for 5,000; any 4 × 10 ml for 10,000; any 3 × 20 ml for 13,000; any 2 × 30 ml for 14,000. Bottles may be mixed across fragrances of the same size. |
| **BR-06** | A promotion is **upcoming** if today < start, **active** if start ≤ today ≤ end (inclusive), **expired** if today > end. Expired promotions are never displayed and their cart rules are never applied. |
| **BR-07** | An active promotion's `cartRule` combines with standing multi-buy rules. For each bottle size, the cart charges the **cheapest** combination of unit prices and available rules across all fragrances in that size. |
| **BR-08** | Ordering does not reserve stock. Sending the WhatsApp message is a request; the order is confirmed only when S & N replies on WhatsApp. This is stated on the order review page and in the message. |
| **BR-09** | Delivery is on **Saturdays only**: within Buea 1,000 FCFA; out of town (anywhere in Cameroon) 1,500 FCFA through a recognised transport agency. Pickup incurs no delivery fee. |
| **BR-10** | S & N is not liable for loss, damage, delay or mishandling when a customer requests an alternative delivery method. The delivery terms on the Contact page state this. |
| **BR-11** | Payment is by MTN Mobile Money or Orange Money after confirmation, with a screenshot forwarded on WhatsApp. MTN details include merchant code `*126*4*802390*amount#`. No card or online payment is collected by the site. |
| **BR-12** | Custom blends are offered on request in 30 ml and 50 ml via WhatsApp; they are not separately listed products. The `/custom-blends` page collects preferences and opens WhatsApp with a request; no blend price is quoted on the site and nothing is confirmed until S & N replies. |
| **BR-21** | Optional website visitor discounts are configured in `src/data/discounts.ts` with an inclusive start/end date, code, whole-number percentage, optional minimum subtotal/cap and terms. A code is valid only while active; it applies once to the retail perfume-oil subtotal after multi-buy savings, rounded to whole FCFA, and never to delivery, wholesale, starter kits or custom blends. No visitor campaign is currently configured. |
| **BR-13** | An order line must reference an existing product, a valid catalogue size and a whole quantity between 1 and 99. Any other stored data is discarded silently. |
| **BR-14** | Delivery requires a non-empty delivery location. Pickup requires no location. |
| **BR-15** | Google reviews are directed to the business's review link (<https://g.page/r/CdPXeaIeL9g_EBM/review>). Home also displays nine real Google reviews transcribed verbatim (names, quotes, star ratings and source, used with permission granted 30 Dec 2026) and a 4.9 / 26-review summary captured 30 Dec 2026, linked to the public Google Maps listing; no invented or edited reviews. The supplied review video and founder clip are not embedded. No customer email address is published on the site. |
| **BR-16** | Collection tags, popularity order, featured flags, product tints and the anniversary 4 × 3 ml deal are editorial aids; they are not stock or sales claims and are pending business confirmation. |
| **BR-17** | Wholesale perfume-oil orders and reseller starter kits are handled as WhatsApp enquiries, not through the retail order selection. The site displays the transcribed wholesale minimums, package contents and prices, and opens WhatsApp with a pre-filled message; final contents, total and delivery are confirmed by S & N on WhatsApp. |
| **BR-18** | The December 2026 starter-kit flyer is authoritative for package contents and prices. Suggested resale prices per bottle come from the handwritten Starter Kit plan; kit resale values and projected margins are computed as `Σ(quantity × suggested selling price)` and `resale value − package price`, labelled as estimates before delivery/other costs, with a confirmation caveat. |
| **BR-19** | Wholesale starter-kit payment details printed on the flyer (MTN `652 279 222` Moses Tumbu; Orange `699 466 539` Manebo Daniel) are shown only on the Wholesale page; retail payment details on Contact/Order are unchanged. Buyers must confirm pack and total on WhatsApp before paying. |
| **BR-20** | Phone number `694 695 314` printed on the wholesale flyer is listed as a business contact alongside `652 279 222` and `680 244 748`; all WhatsApp order/chat links continue to use `237652279222` unless the business confirms another WhatsApp line. |

---

## 4. Functional requirements

Priority: **M** must have (in release 1.0), **S** should have, **C** could have. All
requirements below are implemented unless marked otherwise.

### 4.1 Global shell and navigation (`FR-NAV`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-NAV-01 | M | Every page uses a shared shell with a “Skip to content” link, sticky header and footer. `<title>` and meta description update on every route. |
| FR-NAV-02 | M | The header shows the logo, a spacious desktop navigation with primary links to Home, Shop, Collections, Special Offers, Custom Blends and About Us plus a “More” disclosure containing Sizes & Prices, Wholesale and Contact, a search-free “Shop now” button on large screens, and an order button with a live bottle-count badge. |
| FR-NAV-03 | M | When a promotion is active or upcoming, a slim gold announcement bar above the header links to `/offers` with the promotion kicker and title. It is absent when no promotion is live/upcoming. |
| FR-NAV-04 | M | The active navigation item is visually and programmatically marked (`aria-current="page"`), including product detail pages under Shop and links inside the desktop “More” disclosure; “More” is highlighted while one of its pages is active. |
| FR-NAV-05 | M | On screens narrower than the `xl` breakpoint the primary navigation is replaced by a full-screen menu dialog (role `dialog`, `aria-modal`, labelled “Menu”) with the same links, a WhatsApp button and the online-boutique note. |
| FR-NAV-06 | M | The mobile menu closes on selecting a link, pressing Escape or tapping the close button. While open, page scrolling behind it is locked and restored on close. |
| FR-NAV-07 | M | The footer repeats shop links (including “Wholesale & starter kits”), help links (sizes, delivery & pickup anchor, payment anchor, FAQ anchor, order review, about), location with “Online boutique · no walk-in store”, phone numbers as `tel:` links, social profiles, Google review link, catalogue notice and copyright. |
| FR-NAV-08 | M | Navigating to a new path scrolls to the top; navigating to a URL with a hash (e.g. `/contact#faq`) scrolls smoothly to that section after render. |
| FR-NAV-09 | M | Any unknown URL renders the Not Found page with links back to Home and Shop, with no console errors. |
| FR-NAV-10 | S | If no photo exists for a product, an illustrated, unbranded bottle graphic (`BottleArt`) is shown instead of a broken image. |
| FR-NAV-11 | M | A persistent WhatsApp action (`WhatsAppFab`) stays fixed on every page with an accessible label, is hidden while the order drawer is open, and is raised above mobile order/order-review bars so it never overlaps them; it respects `prefers-reduced-motion`. |
| FR-NAV-12 | M | A dismissible website visitor offer bar appears below the header only while a featured visitor campaign is active, shows the code/offer and lets the visitor apply or dismiss it (dismissal remembered per campaign in localStorage); `?offer=CODE` claims a valid code automatically. No campaign is currently configured. |
| FR-NAV-13 | M | Restrained micro-interactions (button sheen, logo shine, nav underline growth, cart-badge beat, product image zoom/sheen, field focus glow, FAQ hover, sticky WhatsApp pulse) are CSS/framer-motion based, performance-friendly, and disabled or collapsed under `prefers-reduced-motion: reduce`. |
| FR-NAV-14 | M | The desktop “More” disclosure opens and closes on click, sets `aria-expanded`/`aria-controls`, closes on selecting a link, outside clicks, Escape and browser back/forward navigation, and keeps all links reachable by keyboard. |

### 4.2 Home page (`FR-HOME`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-HOME-01 | M | The hero presents the headline “Wear your presence. Leave your impression.”, supporting copy, primary calls to action (explore collection / shop) and the business hero photograph, arranged as a split layout on desktop and stacked on mobile. |
| FR-HOME-02 | M | A welcome section introduces the brand with real business imagery and a link to About. |
| FR-HOME-03 | M | A “Shop by collection” row shows the collections flagged `onHome`, each linking to the corresponding Shop filter. |
| FR-HOME-04 | M | A featured section shows up to four products flagged `featured`, each with image/illustration, audience label, size chips, from-price and add-to-order control. |
| FR-HOME-05 | M | A “Why choose S & N” section presents factual brand propositions (undiluted oils, bottled in Cameroon, long-lasting, value) sourced from business material. |
| FR-HOME-06 | M | When a promotion is active, a promotional band shows its title, dates, value and link to `/offers`; when none is active the band is omitted or shows a sensible fallback without an expired offer. |
| FR-HOME-07 | M | A story section presents the brand imagery and the online/perfume-oil positioning with a link to About. |
| FR-HOME-11 | M | A custom-blends teaser links to `/custom-blends` and explains that blends are available on request in 30 ml and 50 ml, with details confirmed on WhatsApp. |
| FR-HOME-08 | M | A testimonials section displays only real, permissioned Google reviews from `siteConfig.testimonials`: star rating per review, verbatim quote, reviewer name and “Google review” source, plus the Google rating summary (4.9 from 26 reviews, captured 30 Dec 2026) linked to the public listing. It never invents or edits quotes; if the list is empty it falls back to the Google review invitation. The supplied raw screenshots and videos are not embedded. |
| FR-HOME-09 | M | A final call-to-action invites the visitor to shop or ask for help on WhatsApp. |
| FR-HOME-10 | M | A wholesale teaser section shows the starter-kit flyer, wholesale minimums and starter-kit starting price with links to `/wholesale` and a pre-filled WhatsApp starter-kit enquiry. |

### 4.3 Shop, search, filter and sort (`FR-SHOP`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-SHOP-01 | M | `/shop` lists all 26 fragrances as cards showing image or illustration, audience badge, name, short description, size chips, price for the selected card size, and an “Add to order” button. |
| FR-SHOP-02 | M | The result heading shows the active collection/audience name, or “All fragrances”, and the page shows the number of matching fragrances. |
| FR-SHOP-03 | M | Audience tabs allow “All”, “For Her”, “For Him”, “Unisex” and write `audience=women|men|unisex` to the URL (removing `collection` and local filters). |
| FR-SHOP-04 | M | Collection choices allow “All collections” plus every visible non-audience collection, write `collection=<id>` and remove `audience`. |
| FR-SHOP-05 | M | A legacy/alias `collection` value of `women`, `for-her`, `men` or `for-him` is normalised to the corresponding audience filter so old links keep working. Unknown or hidden collections fall back to “all”. |
| FR-SHOP-06 | M | Local filters allow filtering by bottle size (any, 6, 10, 15, 20, 30, 50 ml) and by per-bottle budget ceiling (any, ≤ 2,000, 3,000, 4,000, 5,000, 8,000, 13,000 FCFA). A product matches the budget when its lowest single-bottle price is at or below the ceiling. |
| FR-SHOP-07 | M | A search field filters products by name, family, audience and collection tags, case-insensitively, and stores the query in `q` (replace history). |
| FR-SHOP-08 | M | Sorting offers Featured (default), Most popular, Price: low to high and Price: high to low and stores non-default values in `sort`. Price sorting compares lowest current single-bottle price, then name. |
| FR-SHOP-09 | M | When filters produce no results, an explanatory empty state appears with a “Clear filters” action that resets URL params and local filters. |
| FR-SHOP-10 | M | Shareable URLs reproduce state: `/shop?audience=women`, `/shop?collection=sweet-sensual`, `/shop?audience=men&q=aventus`, `/shop?sort=price-asc`, including on a hard reload or deep link. |
| FR-SHOP-11 | M | On smaller screens filters appear in a modal sheet (role `dialog`, labelled “Filters”) that locks scroll, closes on Escape, shows a live “Show N results” button, and preserves the filtered results when closed. |
| FR-SHOP-12 | S | A size guide link/CTA leads to `/sizes-prices`. |

### 4.4 Product detail (`FR-PROD`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-PROD-01 | M | `/fragrance/:productId` shows the product name, audience label (“For Her/For Him/Unisex · Perfume oil”), description, photograph or illustrated fallback, and collection context. |
| FR-PROD-02 | M | An unknown or missing product id shows a “Fragrance not found” state with navigation back to the shop, without crashing. |
| FR-PROD-03 | M | A size selector (radio group) offers the product's available sizes with the current price for each; changing size updates the displayed price. |
| FR-PROD-04 | M | The page shows the live price for the chosen size and quantity (`price × qty`), a quantity stepper (1–99), and the standing multi-buy hint (“any N × size for X FCFA — applied in your order”) when one exists for the selected size. |
| FR-PROD-05 | M | When a size's price is scheduled to change on a future date, the page states the upcoming price and effective date; once the date arrives, the notice disappears and the new price is charged everywhere. |
| FR-PROD-06 | M | “Add to order” adds the chosen product/size/quantity to the selection and opens the order drawer. |
| FR-PROD-07 | M | “Order on WhatsApp” opens WhatsApp with a message naming the product, selected size, quantity and per-bottle price. |
| FR-PROD-08 | M | Product facts (100% undiluted, bottled in Cameroon), usage cautions, the catalogue notice, and delivery/pickup reminders relevant to ordering are displayed. |
| FR-PROD-09 | M | A “You may also like” section shows up to four related fragrances of the same audience, ordered by popularity, excluding the current product. |
| FR-PROD-10 | S | On mobile, a sticky add-to-order bar keeps the primary action reachable while scrolling. |

### 4.5 Collections (`FR-COLL`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-COLL-01 | M | `/collections` presents all visible collections grouped by kind (audience, occasion, mood), each with name, line, description and representative photograph. |
| FR-COLL-02 | M | Each collection links to its shop view: audience collections to `/shop?audience=…`, others to `/shop?collection=…`. |
| FR-COLL-03 | M | Every visible collection contains at least one product; hiding a collection (`visible: false`) removes it from this page, the shop filter list and the homepage row. |

### 4.6 Sizes & prices (`FR-SIZE`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-SIZE-01 | M | `/sizes-prices` lists all six sizes with price, relative bottle illustration and a short use hint, with the 50 ml current price (13,000 FCFA from 1 Dec 2026) and any future price notice handled by live pricing. |
| FR-SIZE-02 | M | A comparison table lets the visitor select a size and see the active price, and shows the standing multi-buy offers (3 × 6 ml 5,000; 4 × 10 ml 10,000; 3 × 20 ml 13,000; 2 × 30 ml 14,000) with per-bottle value and saving. |
| FR-SIZE-03 | M | The page explains that multi-buy bottles can mix fragrances of the same size, notes custom blends in 30 ml and 50 ml on request, and links bulk/reseller buyers to `/wholesale`. |

### 4.7 Special offers (`FR-OFFER`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-OFFER-01 | M | `/offers` shows the highest-ranked active promotion as the lead offer with its flyer image, title, description, date range, deals, days remaining, terms and a shop CTA. On mobile the flyer is displayed inline below the heading, not underneath text. |
| FR-OFFER-02 | M | Upcoming promotions are shown as “Coming soon” with their dates; expired promotions are hidden entirely. |
| FR-OFFER-03 | M | Standing multi-buy offers are always listed with their quantities, bundle price, normal price and saving. |
| FR-OFFER-04 | M | Active promotional cart rules (e.g. 5 × 10 ml for 10,000 FCFA during 12–20 December 2026) are applied automatically in the order selection and labelled in the drawer/order summary. |
| FR-OFFER-05 | M | Expired promotions are hidden automatically: with the live date of 28 December 2026 both the anniversary bundles (12–20 December 2026) and the 1–12 December gift promotion are expired and not shown; the page states that no limited-time offer is running and shows the standing multi-buy offers. Unit tests with injected dates verify the 17 December active state. |
| FR-OFFER-06 | S | The page explains how to claim an offer (add qualifying bottles to the order; price applied automatically; availability confirmed on WhatsApp) and links reseller buyers to `/wholesale`. |
| FR-OFFER-07 | M | `/offers#website-offer` displays the active featured visitor campaign with its code, percentage, validity dates, terms, copy-code and apply controls; when applied the page confirms it and links to Shop. |
| FR-OFFER-08 | M | The visitor offer is applied to the retail perfume-oil subtotal after multi-buy savings in the drawer, mobile order bar, order review summary and WhatsApp message; invalid, expired, upcoming or ineligible codes show an inline error and do not change totals. |
| FR-OFFER-09 | M | A code can be removed on `/order`; only one visitor code applies per order. |

### 4.8 About (`FR-ABOUT`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-ABOUT-01 | M | `/about` presents the brand story (including the supplied founding date 12 December 2025), philosophy, commitment, approach to fragrance and vision using only non-fabricated copy consistent with supplied material, with business photographs, and mentions wholesale supply and reseller starter kits. |
| FR-ABOUT-02 | M | Calls to action link to Shop, Contact and WhatsApp. |
| FR-ABOUT-03 | M | `/about#team` presents the founder and business partner profiles (portrait with descriptive alt text, name, role, supplied bio, founder milestones) transcribed from the supplied writeups, and Home includes a compact founders teaser linking to `/about#team`. |

### 4.8a Custom blends (`FR-BLEND`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-BLEND-01 | M | `/custom-blends` explains that custom blends are available on request in 30 ml and 50 ml, how the request process works (brief → WhatsApp reply confirming blend, price and availability → confirm/pay/receive), and that nothing is confirmed until S & N replies. |
| FR-BLEND-02 | M | A guided form collects optional name, one or more scent families (or free-text fragrances/notes already loved), occasion, strength/presence, required 30 ml/50 ml bottle size, and optional dislikes/sensitivities/notes. |
| FR-BLEND-03 | M | Submitting without at least one scent family or loved-note text, or without a bottle size, is blocked with inline `role="alert"` errors and does not open WhatsApp. |
| FR-BLEND-04 | M | A live WhatsApp message preview updates as the form changes and can be copied; submitting opens WhatsApp with the pre-filled request (including a claimed website offer code when active) and shows a sent status with fallback guidance. |
| FR-BLEND-05 | M | No blend price or capability is invented or quoted on the site; custom blends are excluded from visitor discounts and the retail cart. |
| FR-BLEND-06 | S | Links to `/custom-blends` appear in the header/footer, Home teaser, About, Shop, Sizes & Prices and Contact FAQ/inquiry links. |

### 4.9 Contact, delivery, payment and FAQ (`FR-CONTACT`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-CONT-01 | M | `/contact` lists the phone numbers (`652 279 222`, `680 244 748`, `694 695 314`), a WhatsApp chat button, social profiles (TikTok, Facebook), location (Buea, Cameroon — online boutique, no walk-in store) and the Google review link. No email address is shown. |
| FR-CONT-02 | M | The `#delivery` section states Saturday-only delivery, the Buea fee (1,000 FCFA), out-of-town fee (1,500 FCFA), recognised transport agencies, confirmation of delivery period on WhatsApp, and the alternative-delivery disclaimer. |
| FR-CONT-03 | M | The `#delivery` section explains pickup at Moki's Garage, Buea, Tuesday–Friday 9:00 AM–4:00 PM, explicitly labelled “Pickup point only — we do not have a walk-in store.” |
| FR-CONT-04 | M | The `#payment` section lists MTN Mobile Money (683 315 497, Sakwe Melvis, merchant code `*126*4*802390*amount#`) and Orange Money (692 358 645, Yannick Bebongnchu), with the instruction to pay after confirmation and forward a screenshot on WhatsApp. |
| FR-CONT-05 | M | The `#faq` section renders an accessible accordion of all FAQ items (`aria-expanded`, `aria-controls`, numbered button/panel ids). The first item is open by default; items toggle on click. |
| FR-CONT-06 | M | The FAQ includes the question “Do you have a physical store?” and answers that S & N is an online boutique with Saturday delivery or pickup at Moki's Garage. |
| FR-CONT-07 | M | An inquiry form collects an optional name and phone number, a topic (choosing a fragrance, an order placed, delivery or pickup, gifts or bulk orders, wholesale or starter kits, custom blends, something else) and a required message. Submitting an empty message shows an inline error (“Please write a short message.” with `role="alert"`, linked via `aria-describedby`); a valid submit opens WhatsApp with a pre-filled inquiry message. |
| FR-CONT-08 | M | Deep links `/contact#delivery`, `/contact#payment` and `/contact#faq` scroll to the relevant section; footer links use these anchors. |
| FR-CONT-09 | M | The FAQ includes questions and answers about wholesale/reseller starter kits and buying perfume oil without bottles (referring to 100 ml/50 ml nozzle bottles and WhatsApp). |
| FR-CONT-10 | S | The FAQ points visitors to the Special Offers page for current promotions and directs custom-blend questions to `/custom-blends` or WhatsApp. |

### 4.10 Order selection / cart (`FR-CART`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-CART-01 | M | Adding a product stores `{ productId, ml, qty }`. Adding an existing product+size increments its quantity; otherwise a new line is appended. Quantity is clamped to 1–99. |
| FR-CART-02 | M | The selection persists in `localStorage` under `sn-order-v1` and is restored on reload. Storage failures (private mode, quota) do not break the current visit. |
| FR-CART-03 | M | Stored data is sanitised on load: malformed JSON, unknown products, invalid sizes, non-positive/non-finite quantities are discarded; quantities are floored and capped at 99. |
| FR-CART-04 | M | Adding an item opens the order drawer (dialog labelled “Your order”) showing line items with product name, size, unit price, quantity stepper, line total, remove button, bottle count, applied multi-buy labels, list total, savings and subtotal. |
| FR-CART-05 | M | The drawer shows an empty state with a “Browse fragrances” link when there are no items, and a note that delivery is added on the next step. |
| FR-CART-06 | M | The drawer’s “Review order” action navigates to `/order`. It closes via close button, backdrop or Escape, and restores scroll. |
| FR-CART-07 | M | Totals are computed automatically: per bottle size, across fragrances, choose the cheapest combination of unit prices, standing multi-buy rules and active promotion cart rules; savings = list total − subtotal. |
| FR-CART-08 | M | A mobile sticky order bar (on pages where shown) summarises item count and the discounted subtotal and opens the drawer; the header order button shows a badge with total bottle count. |
| FR-CART-10 | M | The drawer shows the applied visitor-offer row and discounted subtotal when a valid code is claimed, without changing the `cartTotals()` multi-buy calculation. |
| FR-CART-09 | M | Removing a line (Remove button or setting its quantity to 0) deletes it from the selection and from storage. After an order is sent, “Clear order & go home” empties the selection and storage. |

### 4.11 Order review and WhatsApp handoff (`FR-ORDER`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-ORD-01 | M | `/order` with an empty selection shows an empty state explaining there is nothing to review and a link to browse fragrances. It never pre-seeds items. |
| FR-ORD-02 | M | With items, `/order` lists each line with product, size, unit price, quantity stepper, line total and remove action; the selection can be edited inline. |
| FR-ORD-03 | M | A summary panel shows bottle count, list total, multi-buy savings and applied bundle labels, any visitor-offer discount, delivery fee (or pickup), and estimated total. |
| FR-ORD-13 | M | `/order` includes a Website offer section where a code can be entered, validated and removed; errors are announced with `role="alert"` and the applied code/discount is shown in the summary and preview. |
| FR-ORD-04 | M | Delivery/pickup options are “Within Buea — 1,000 FCFA” (default), “Out of town (anywhere in Cameroon) — 1,500 FCFA” and “Pick up at Moki's Garage, Buea (Tue–Fri, 9:00–4:00 PM) — free”. |
| FR-ORD-05 | M | The details form collects name (optional), delivery location (required when a delivery option is chosen; field hidden for pickup) and optional instructions. |
| FR-ORD-06 | M | Submitting without the required location is blocked, shows an inline error (“Please tell us where to deliver.” with `role="alert"`), and does not navigate or open WhatsApp. |
| FR-ORD-07 | M | “Preview message” toggles a preview of the exact WhatsApp message text (`<pre>`), including placeholder location “To be shared” until a location is entered. |
| FR-ORD-08 | M | “Send order on WhatsApp” (and the preview send button) opens `https://wa.me/237652279222?text=…` in a new tab with the itemised, URL-encoded message, then shows a sent state headed “Order sent to WhatsApp” with recovery guidance if WhatsApp did not open, and a Google review invitation. |
| FR-ORD-09 | M | The message lists greeting, optional “My name is …”, numbered lines with product name, size, quantity and per-bottle price, list total and savings when applicable, subtotal, any website-offer discount and subtotal after offer, delivery fee and total (or pickup wording and total) for delivery/pickup, delivery location or pickup collection point, optional instructions, and “Please confirm availability and delivery arrangements.” |
| FR-ORD-10 | M | The page states that sending the message does not confirm the order and that the order is confirmed only when S & N replies, and explains payment after confirmation. |
| FR-ORD-11 | M | After sending, “Clear order & go home” empties the selection and returns to `/`. |
| FR-ORD-12 | M | When `/order` is reached without prior steps, no previous data is fabricated; all details are entered by the visitor in this session. |

### 4.12 Content management (`FR-DATA`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-DATA-01 | M | All products, sizes, prices, multi-buy rules and audiences are defined in `src/data/catalog.ts`, which has no imports so that Node can import it during the post-build. |
| FR-DATA-02 | M | All contact, delivery, pickup, payment, FAQ, social and policy content is defined in `src/data/config.ts`. |
| FR-DATA-03 | M | Promotions are defined in `src/data/promotions.ts` with start/end dates and optional cart rule; expired promotions are filtered by the pricing module. |
| FR-DATA-04 | M | Image paths are resolved through `asset()` with the build base path, and product photo mapping is kept separately in `src/data/images.ts`. |
| FR-DATA-05 | M | No component hard-codes a price, phone number, delivery fee or promotion date. |
| FR-DATA-06 | M | Wholesale price-list rows, starter-kit packages, suggested resale prices, wholesale payment details and delivery note are defined in `src/data/wholesale.ts`, with resale/margin calculations covered by unit tests. |
| FR-DATA-07 | M | Founder/partner profiles (names, roles, bios, stats, portrait paths, dimensions and alt text) are defined in `src/data/founders.ts` and covered by unit tests, including checks that the deployed portrait files exist. |
| FR-DATA-08 | M | Website visitor discounts are defined in `src/data/discounts.ts` and pure validation/application logic in `src/lib/discounts.ts`; custom-blend options and the message builder live in `src/lib/customBlend.ts`, both covered by unit tests. |

### 4.13 SEO and discoverability (`FR-SEO`)


| ID | Priority | Requirement |
| --- | --- | --- |
| FR-SEO-01 | M | `index.html` sets title, description, canonical URL, theme colour, Open Graph and Twitter card metadata, icons and web manifest. |
| FR-SEO-02 | M | The post-build replaces `__SITE_URL__` placeholders in `index.html` with the configured public site URL. |
| FR-SEO-03 | M | JSON-LD `OnlineStore` structured data includes name, slogan, description, URL, image, logo, founding date, founder/member profiles, telephone numbers, price range, currency, accepted payment methods, area served, locality/region/country and `sameAs` profile/review links. |
| FR-SEO-04 | M | Every route sets its own `document.title` (with “| S & N Fragrance World” suffix except Home), meta description and canonical URL via `usePageMeta`; query strings/hashes are stripped from the canonical path. |
| FR-SEO-05 | M | The post-build writes `sitemap.xml` with the 9 canonical static routes (including `/custom-blends`, `/wholesale` and `/about`) and 26 product routes (35 entries); filtered/search shop query URLs are excluded because they canonicalize to `/shop`; `robots.txt` references the sitemap. |
| FR-SEO-08 | M | On Cloudflare Workers, HTTP requests on the apex and requests on the legacy `workers.dev` hostname return a permanent 301 to the matching path/query on `https://snfragranceworld.com/`; `www.snfragranceworld.com` also returns 301 to the matching path/query on the apex (verified live on 30 Dec 2026); local/preview hosts are left untouched. |
| FR-SEO-06 | M | Unknown URLs served by static hosting are redirected to the SPA's nested route and render the correct page or the in-app Not Found page, without a server redirect loop. |
| FR-SEO-07 | M | A `<noscript>` block offers business name, WhatsApp link and phone numbers when JavaScript is unavailable. |

### 4.14 Wholesale and starter kits (`FR-WHOLE`)

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-WHOLE-01 | M | `/wholesale` shows the wholesale price list with each size, minimum bottle quantity, pack price and per-bottle equivalent (3 ml × 12 = 6,000; 6 ml × 12 = 18,000; 10 ml × 10 = 20,000; 15 ml × 6 = 18,000 FCFA), plus the “Without bottles” note about 100 ml/50 ml nozzle bottles and a WhatsApp enquiry link. |
| FR-WHOLE-02 | M | The page shows Bronze (50,000), Silver (75,000) and Gold (100,000 FCFA) starter-kit cards with their tier, flyer contents, extras and a WhatsApp link pre-filled with the kit name and price. |
| FR-WHOLE-03 | M | The page lists buying and suggested selling prices per bottle size, and for each kit a suggested resale value and projected margin computed from flyer contents × suggested unit prices, labelled as estimates before delivery/other costs with a caveat to confirm current contents, prices and availability on WhatsApp. |
| FR-WHOLE-04 | M | The page shows wholesale Mobile Money details from the starter-kit flyer (MTN `652 279 222` Moses Tumbu; Orange `699 466 539` Manebo Daniel) with a confirm-before-paying note and a link to retail payment details on `/contact#payment`; it also shows nationwide delivery from Buea with timing/cost confirmed on WhatsApp, business phone numbers and the online-only notice. |
| FR-WHOLE-05 | M | Both wholesale flyer images are displayed with descriptive `alt` text (hero starter-kit flyer, price-list section flyer), `/wholesale` has its own title/meta description and sitemap entry, and the page has no horizontal overflow from 320 px mobile up. |
| FR-WHOLE-06 | S | A Home teaser, footer/nav links and links from `/offers` and `/sizes-prices` direct wholesale/reseller visitors to `/wholesale`; the contact inquiry form offers a wholesale/starter-kit topic. |

---

## 5. Data requirements

### 5.1 Logical data model

| Entity | Key fields | Source | Notes |
| --- | --- | --- | --- |
| **Product** | `id` (slug, stable), `name`, `audience` (`women｜men｜unisex`), `family` (nullable), `description` (empty → neutral fallback), `notes.{top,middle,base}` (arrays, empty until supplied), `sizes[]`, `collections[]`, `featured`, `popularity` (lower = more popular), `tint` (hex for illustrated bottle) | `src/data/catalog.ts` | 26 products; 16 have photographs, 10 use the illustrated bottle. |
| **SizeOption** | `ml`, `prices[{from, price}]`, `scale`, `hint` | `src/data/catalog.ts` | 6 sizes; 50 ml has two dated prices. |
| **MultiBuy** | `ml`, `quantity`, `price` | `src/data/catalog.ts` | 4 standing rules. |
| **Audience** | `id`, `label`, `short`, `description` | `src/data/catalog.ts` | 3 audiences. |
| **Collection** | `id`, `name`, `kind` (`audience｜mood｜occasion`), `line`, `description`, `image`, `visible`, `onHome` | `src/data/collections.ts` | 9 collections, all visible and non-empty; 6 on home. |
| **Promotion** | `id`, `type`, `title`, `kicker`, `description`, `startDate`, `endDate`, `image`, `deals[]`, `terms[]`, `featuredRank` | `src/data/promotions.ts` | 2 promotions; both expired and hidden as of 28 Dec 2026 (anniversary 12–20 Dec, gift 1–12 Dec). |
| **Deal** | `title`, `price`, `originalPrice`, `valueNote`, `cartRule` (nullable `{ml, quantity, price}`) | within Promotion | Anniversary 5 × 10 ml rule is applied in carts; 4 × 3 ml is informational. |
| **Business config** | contact (3 phone numbers), social, review link, Google review summary (rating, count, capture date, listing URL), delivery zones/terms, pickup, payment methods, product facts/cautions, catalogue notice, testimonials (9 verbatim Google reviews with ratings), FAQ (12 items) | `src/data/config.ts` | Single object `siteConfig`. |
| **Wholesale price row** | `ml`, `bottles`, `price` | `src/data/wholesale.ts` | 4 minimum-order rows: 3/6/10/15 ml. |
| **Reseller unit price** | `ml`, `buying`, `selling` | `src/data/wholesale.ts` | Suggested buying/selling price per bottle for 3–50 ml. |
| **Starter kit** | `id` (`bronze｜silver｜gold`), `name`, `tier`, `price`, `includes[{ml, quantity}]`, `extras[]` | `src/data/wholesale.ts` | 3 packages from the Dec 2026 flyer; resale value/margin derived by helpers. |
| **Wholesale payment** | `note`, `methods[{id, label, number, name}]` | `src/data/wholesale.ts` | MTN/MOMO and Orange/OM accounts printed on the starter-kit flyer. |
| **Founder/Partner** | `id`, `name`, `role`, `image`, `imageWidth`, `imageHeight`, `alt`, `bio[]`, optional `stats[{value, label}]` | `src/data/founders.ts` | Two profiles from the supplied writeups/portraits; founder has three supplied milestones. |
| **Image manifest** | hero/welcome/story/craft/aboutWide/promoAnniversary/ogImage, `wholesale{priceList, starterKit}`, `founders{melvis, yannick}`, `collections{}`, `products{}`, `gallery[]` | `src/data/images.ts` | Resolved with `asset()` for base path. |
| **CartLine** | `productId`, `ml`, `qty` | `localStorage` `sn-order-v1` | Not an order record; never leaves the client except in the WhatsApp message. |
| **OrderDetails** | `name`, `location`, `method` (zone id or `pickup`), `instructions` | Form state on `/order` | Not persisted. |
| **Route/query state** | `audience`, `collection`, `sort`, `q`, local `size`, `budget` | URL search params | Shareable; local filters reset when audience/collection changes. |

### 5.2 Persistence

- Only `sn-order-v1` is stored in `localStorage`, containing a JSON array of `CartLine`.
- No cookies, no IndexedDB, no server-side storage, no analytics identifiers.
- On read, data is validated by `sanitise()` (see FR-CART-03); invalid content is discarded and the app renders an empty selection.

### 5.3 URL contract

| URL pattern | Meaning |
| --- | --- |
| `/` | Home |
| `/shop` | All fragrances |
| `/shop?audience=women｜men｜unisex` | Audience filter |
| `/shop?collection=<id>` | Curated collection filter; legacy aliases `women`, `for-her`, `men`, `for-him` normalise to audience filters |
| `/shop?q=<text>` | Search query |
| `/shop?sort=featured｜popular｜price-asc｜price-desc` | Sort order (default `featured` omitted) |
| `/fragrance/<productId>` | Product detail |
| `/collections`, `/sizes-prices`, `/offers`, `/custom-blends`, `/wholesale`, `/about`, `/contact`, `/order` | Static routes (`/offers#website-offer`, `/wholesale#price-list`, `/wholesale#kits`, `/about#team` section anchors) |
| `/?offer=<code>` (also `?discount=<code>`) | Claims a valid active visitor offer code and stores it in the browser |
| `/contact#delivery`, `#payment`, `#faq` | Section anchors |
| any unknown path | Not Found page |

### 5.4 Data quality rules

- Product ids are lowercase kebab-case and used as URL slugs; renaming an id breaks existing links and must be avoided or redirected.
- Sizes per product must be a subset of `SIZES`; all products currently stock all six sizes.
- Every collection referenced by a product must exist; every visible collection must have at least one product (verified by the data).
- Price arrays must be sorted conceptually by date; the engine sorts by `from` descending at read time.
- Promotion dates are inclusive and must be valid ISO dates; `featuredRank` determines which active promotion is featured.
- The catalogue notice must accompany product names (footer and product pages).
- Every starter-kit bottle size must be one of the reseller unit-price sizes; package contents/prices, suggested resale values and margins are transcribed and asserted in `src/lib/wholesale.test.ts`. Changes to source flyers must update both data and tests, and retain the source-confirmation caveat.

---

## 6. External interface requirements

### 6.1 User interfaces

- Responsive layout from 320 px up, tested at 390×844 (mobile) and 1440×900 (desktop), with overflow checks at 320/360/390/768/1024/1280/1440 px.
- Dark ink header/footer with champagne-gold accents, warm ivory body background, serif display type and sans-serif body type.
- All interactive elements reachable by keyboard with visible focus indicators (`:focus-visible`), except where noted in the accessibility document.
- No horizontal overflow at tested widths.

### 6.2 WhatsApp interface

- Outbound links use `https://wa.me/<E.164 number without +>?text=<encodeURIComponent(message)>`, opened with `target="_blank"` and `rel="noopener noreferrer"` where rendered as anchors.
- Ordering number for retail and wholesale/starter-kit enquiries: `237652279222`.
- Quick chat links prefix “Hello S & N Fragrance World! ”; starter-kit links name the package and price.
- The site never sends messages itself and has no WhatsApp Business API integration.

### 6.3 Hosting / build interface

- Primary host: Cloudflare Workers Static Assets via Workers Builds (`wrangler.toml` `[assets]` with `not_found_handling = "single-page-application"`; build command `npm run build`, deploy command `npx wrangler deploy`; build variables `NODE_VERSION=22`, `BASE_PATH=/`, `SITE_URL=https://s-n-fragrance-world.bebongnchu-yannick.workers.dev/` or custom domain).
- Fallback host: GitHub Pages project site at `https://bebsyanski.github.io/s-n-fragrance-world/` (build derives `BASE_PATH`/`SITE_URL` from the repository name).
- Build inputs: `BASE_PATH` (default `/`) and `SITE_URL` (default `https://bebsyanski.github.io/s-n-fragrance-world/`); `WORKERS_CI=1` selects Workers `_headers` output, `CF_PAGES=1` selects Cloudflare Pages `_redirects`/`_headers`.
- Build outputs in `dist/`: `index.html` (with resolved site URL), hashed JS/CSS under `assets/`, host-specific fallback (`_headers` for Workers; `_redirects`/`_headers` for Pages; `404.html` for GitHub Pages), `sitemap.xml` (35 URLs), `robots.txt`, `site.webmanifest`, favicons, `og-image.jpg`, and `images/**`.
- Cloudflare Workers contract: unknown paths return `index.html` with HTTP 200 at the original URL via Static Assets SPA fallback.
- GitHub Pages fallback contract: for an unknown path the host serves `404.html`; its inline script rewrites the location to `<base>?/<route>[&<query>][#hash]`; the inline script in `index.html` restores the path before the router starts.

### 6.4 Storage interface

- `window.localStorage` keys `sn-order-v1` (order selection), `sn-offer-code-v1` (claimed visitor offer code) and `sn-offer-dismissed-v1` (dismissed visitor-offer bar campaign id). Read failures are caught; write failures are non-fatal.

### 6.5 External navigations

- Google review link, TikTok profile, Facebook search fallback, `tel:` links, `wa.me` links. All external links use `rel="noopener noreferrer"` where opened in a new tab.

---

## 7. Non-functional requirements

### 7.1 Performance (`NFR-PERF`)

| ID | Requirement |
| --- | --- |
| NFR-PERF-01 | The production build is a static bundle with a single JS entry and CSS file; images are WebP (38 files, ≈ 3.2 MB total on disk, loaded lazily below the fold) and fonts are self-hosted WOFF2 subsets with `font-display: swap`. |
| NFR-PERF-02 | Below-the-fold images use `loading="lazy"` and `decoding="async"`. |
| NFR-PERF-03 | No runtime requests to third-party origins. |
| NFR-PERF-04 | Pricing and cart totals are computed in memory; the largest quantity (99) and 26 products make the dynamic-programming cost negligible. |
| NFR-PERF-05 | Page transitions do not require a full reload; navigation is client-side. |

### 7.2 Compatibility (`NFR-COMPAT`)

| ID | Requirement |
| --- | --- |
| NFR-COMPAT-01 | Works in current Chrome, Edge, Firefox and Safari (desktop and mobile), targeting ES2020 output. |
| NFR-COMPAT-02 | Works when served at `/` and under a sub-path such as `/s-n-fragrance-world/` (assets, router basename, 404 fallback, canonical and sitemap all respect the base path). |
| NFR-COMPAT-03 | A JavaScript-disabled visitor still sees contact details via `<noscript>`. |

### 7.3 Accessibility (`NFR-A11Y`)

| ID | Requirement |
| --- | --- |
| NFR-A11Y-01 | Semantic landmarks: `header`, `nav` (Main/Mobile), `main` with `id="main"`, `footer`; one `h1` per page; “Skip to content” link as first focusable element. |
| NFR-A11Y-02 | Interactive custom controls expose ARIA roles/states: tabs (Shop audience), radio groups (size selectors, quantity steppers via buttons with labels), dialogs (`aria-modal`, `role="dialog"`, labels), accordions (`aria-expanded`, `aria-controls`), alerts (`role="alert"`), order count label. |
| NFR-A11Y-03 | Text and interactive colours meet WCAG 2.1 AA contrast targets on their surfaces (gold-deep focus ring on light surfaces, gold focus ring on dark). |
| NFR-A11Y-04 | All meaningful images have descriptive `alt` text; decorative images use `alt=""`. |
| NFR-A11Y-05 | Motion respects `prefers-reduced-motion: reduce` (animations/transitions minimised, smooth scrolling disabled). |
| NFR-A11Y-06 | Overlays (mobile menu, filter sheet, cart drawer) lock background scroll, close on Escape, and restore scrolling. |

### 7.4 Privacy, security and compliance (`NFR-SEC`, `NFR-PRIV`)

| ID | Requirement |
| --- | --- |
| NFR-PRIV-01 | No analytics, advertising pixels, cookies, or third-party embeds. |
| NFR-PRIV-02 | Order details are not transmitted anywhere except the user-initiated WhatsApp link; no server stores them. |
| NFR-PRIV-03 | No email address or personal data of the owner is published beyond the business contacts printed on flyers. |
| NFR-SEC-01 | External links opened in new tabs use `rel="noopener noreferrer"`. |
| NFR-SEC-02 | User-supplied text is inserted only as React text nodes (escaped) and URL-encoded into `wa.me` links; there is no `dangerouslySetInnerHTML` with user data. |
| NFR-SEC-03 | No secrets or API keys exist in the repository or bundle. |
| NFR-SEC-04 | `npm audit` reports zero vulnerabilities; dependency versions are pinned in `package-lock.json`. |

### 7.5 Reliability and maintainability (`NFR-REL`, `NFR-MAINT`)

| ID | Requirement |
| --- | --- |
| NFR-REL-01 | The catalogue remains fully browsable if `localStorage` is unavailable or corrupt. |
| NFR-REL-02 | Unknown product ids and collection ids degrade gracefully (Not Found state / “all” filter). |
| NFR-REL-03 | Strict TypeScript (`strict`, `noUnusedLocals`, `noUnusedParameters`) passes with zero errors. |
| NFR-REL-04 | ESLint passes with zero errors and zero warnings; Prettier formatting is enforced. |
| NFR-REL-05 | Business content is separated from presentation; changing prices/promotions/contact details requires editing data files only. |
| NFR-REL-06 | Every code change runs through type-check, lint, tests and build in CI, and deploys automatically from `main`. |

### 7.6 Search engine optimisation (`NFR-SEO`)

| ID | Requirement |
| --- | --- |
| NFR-SEO-01 | Each route has a unique, descriptive title and meta description; homepage title includes brand, product category and location. |
| NFR-SEO-02 | Canonical URL, Open Graph and Twitter card metadata are present and route-aware (`usePageMeta`); `og-image.jpg` is 1200×630; one canonical HTTPS origin (`https://snfragranceworld.com/`) with 301 redirects from HTTP, `www` and legacy hosts. |
| NFR-SEO-03 | `OnlineStore` JSON-LD validates structurally and matches visible business facts, including founding date and founder/member profiles. |
| NFR-SEO-04 | `sitemap.xml` lists all 35 indexable canonical URLs (9 static + 26 products, no filtered query URLs); `robots.txt` allows crawling and points to the sitemap. |

---

## 8. Use cases and user stories

### 8.1 UC-01 Browse and buy a single fragrance via the order selection

**Actor:** Shopper. **Preconditions:** Site loaded, selection empty.

1. Shopper opens Shop, filters to “For Her” (URL becomes `/shop?audience=women`).
2. Shopper opens a product, chooses 30 ml, sets quantity 2, and sees 16,000 FCFA with a “2 for 14,000 FCFA” hint.
3. Shopper adds to order; the drawer opens showing 2 × 30 ml at 14,000 FCFA with 2,000 FCFA savings.
4. Shopper reviews the order, chooses “Within Buea”, enters name and location, previews the message, sends on WhatsApp.
5. Sent state is shown with the review link; shopper clears the order and returns home.

**Postconditions:** Selection cleared after “Clear order”; WhatsApp opened with an itemised message; no server state.

**Acceptance:** Covered by browser QA flows A and C (see [TESTING_AND_QA.md](TESTING_AND_QA.md)).

### 8.2 UC-02 Mix fragrances to reach a multi-buy price

**Actor:** Shopper.

1. Shopper adds 2 × 10 ml Pink Chiffon and 2 × 10 ml Baccarat Rouge.
2. Drawer shows 4 bottles, list total 12,000, multi-buy savings −2,000, subtotal 10,000 FCFA.
3. On `/order` with Buea delivery the estimated total is 11,000 FCFA and the message includes the applied rule.

**Acceptance:** Covered by flow A and unit tests for `cartTotals`.

### 8.3 UC-03 Order for delivery outside Buea or pickup

**Actor:** Shopper.

- Choosing “Out of town” adds 1,500 FCFA and requires a location (e.g. “Douala, Bonamoussadi”).
- Choosing pickup hides the location field, charges no delivery fee, and writes “Collection: Pickup at Moki's Garage, Buea (Tuesday to Friday, 9:00 AM – 4:00 PM)” in the message.
- Submitting a delivery order with an empty location is blocked with an inline error.

### 8.4 UC-04 Find a fragrance by search or legacy link

**Actor:** Shopper or referrer.

- Opening `/shop?q=oud` shows only “Oud Dove”.
- Opening a legacy link `/shop?collection=for-her` shows Women's Fragrances with the “For Her” audience tab selected.
- Searching a non-matching term shows the empty state; “Clear filters” restores all 26 fragrances.

### 8.5 UC-05 Check current prices and offers

**Actor:** Shopper.

- `/sizes-prices` shows prices for all six sizes including 50 ml at 13,000 FCFA and standing multi-buy savings.
- On 28 December 2026 `/offers` shows no limited-time promotion (both supplied promotions expired and hidden), explains that standing multi-buy prices apply every day and links to `/wholesale`. With an injected 17 December 2026 date, unit and browser checks confirm the anniversary promotion (12–20 December 2026) was active with 5 × 10 ml for 10,000 FCFA.

### 8.6 UC-06 Contact the business or leave a review

**Actor:** Shopper.

- `/contact` shows WhatsApp, phones, socials, delivery/pickup/payment and FAQ; the inquiry form opens WhatsApp with a validated message.
- The Google review link is available on Home, Contact, footer, after sending an order, and in structured data.

### 8.7 UC-07 Business updates prices and promotions

**Actor:** Business owner / maintainer.

1. Edit `SIZES`, `MULTI_BUY`, `PRODUCTS` in `src/data/catalog.ts` or add/change entries in `src/data/promotions.ts`.
2. Unit tests and build run; on merge to `main` the pipeline deploys.
3. Prices, badges, hints, carts, messages and offers reflect the new data immediately; expired promotions vanish automatically.

### 8.8 UC-08 Reseller checks wholesale prices and starter kits

**Actor:** Reseller / shop owner. **Preconditions:** Site loaded.

1. Reseller opens `/wholesale` from the header, footer, Home teaser or an Offers/Sizes link.
2. Reseller reads the wholesale minimum-order price list (12 × 3 ml from 6,000 FCFA, up to 15 ml) and the note about 100 ml/50 ml nozzle bottles without bottles.
3. Reseller compares Bronze (50,000), Silver (75,000) and Gold (100,000 FCFA) starter kits, including bottle contents, extras, suggested resale values and projected margins.
4. Reseller taps “Order Bronze kit” (or Silver/Gold) or “Order wholesale”; WhatsApp opens with a pre-filled message naming the package/price or wholesale enquiry.
5. Reseller confirms pack contents, total, delivery timing/cost and payment on WhatsApp; if paying by Mobile Money, uses the wholesale flyer accounts shown on the page after confirmation.

**Postconditions:** No cart item or local storage is changed; the conversation continues on WhatsApp.

**Acceptance:** Covered by `src/lib/wholesale.test.ts`, browser route/content checks and [TESTING_AND_QA.md](TESTING_AND_QA.md) §3.

### 8.9 User stories summary

| ID | As a… | I want to… | So that… | Requirements |
| --- | --- | --- | --- | --- |
| US-01 | Shopper | understand what S & N sells and trust it is real | I feel safe ordering | FR-HOME-*, FR-ABOUT-*, FR-PROD-08 |
| US-02 | Shopper | see prices in FCFA for every bottle size | I can decide what fits my budget | FR-SIZE-*, FR-PROD-03/04, FR-DATA-01 |
| US-03 | Shopper | filter fragrances by who it is for, mood or occasion | I find something suitable quickly | FR-SHOP-*, FR-COLL-* |
| US-04 | Shopper | build an order of mixed bottles and see bundle savings | I get the best price without calculating | FR-CART-01..09, BR-05..07 |
| US-05 | Shopper | send my order on WhatsApp with all details written out | I don't have to type it myself | FR-ORD-01..12, FR-PROD-07 |
| US-06 | Shopper outside Buea | know delivery fee, day and conditions | I know when and how my order arrives | FR-CONT-02, FR-ORD-04/05 |
| US-07 | Shopper near Buea | collect my order without thinking it is a shop | I can choose pickup confidently | FR-CONT-03, BR-01 |
| US-08 | Shopper | know how to pay safely after confirmation | I can pay by Mobile Money | FR-CONT-04, BR-11 |
| US-09 | Happy customer | leave a Google review | I can support the business | FR-HOME-08, FR-CONT-01, FR-ORD-08, BR-15 |
| US-10 | Business owner | change prices, products, offers and contacts in data files | I can keep the site current without redesign | FR-DATA-01..06, UC-07 |
| US-11 | Maintainer | have automated checks and deployment | changes go live safely and quickly | NFR-REL-*, [DEPLOYMENT.md](DEPLOYMENT.md) |
| US-12 | Reseller / wholesaler | see wholesale minimums, starter-kit contents, suggested resale prices and order on WhatsApp | I can start selling S & N oils with clear numbers | FR-WHOLE-01..06, BR-17..20, UC-08 |

---

## 9. Verification and traceability

| Requirement area | Verification method | Evidence |
| --- | --- | --- |
| Pricing, promotion dates, multi-buy DP, totals, formatting | Unit tests (`src/lib/pricing.test.ts`, 21 tests) | `npm test` |
| WhatsApp message content and links | Unit tests (`src/lib/whatsapp.test.ts`, 9 tests) | `npm test` |
| Real Google reviews and rating summary consistency | Unit tests (`src/data/testimonials.test.ts`, 3 tests) | `npm test` |
| Wholesale price list, starter-kit prices/contents, suggested resale values and projected margins | Unit tests (`src/lib/wholesale.test.ts`, 5 tests) | `npm test` |
| Routes, titles, broken images, horizontal overflow (320–1440 px), console errors, wholesale/FAQ content and WhatsApp links | Headless Chrome route sweep (13 routes × 2 viewports) + overflow/content checks | [TESTING_AND_QA.md](TESTING_AND_QA.md) §3 |
| Cart, multi-buy, drawer, order form, preview, validation, sent state, URL filters, pagination-free shop state, mobile menu/sheet, FAQ accordion, anchors, persistence/sanitisation, offers expiry, sizes selection | Headless Chrome interaction flows (61 checks) | [TESTING_AND_QA.md](TESTING_AND_QA.md) §4 |
| Deep links and assets under GitHub Pages base path | Sub-path build + Pages-like server (404 fallback) checks | [TESTING_AND_QA.md](TESTING_AND_QA.md) §5 |
| Types, lint, formatting | `npm run typecheck`, `npm run lint`, `npm run format` | CI logs |
| Dependency security | `npm audit` | zero vulnerabilities |
| Production build, sitemap (35 entries), robots, host fallback (`_headers`/`404.html`/`_redirects`), placeholder replacement | `npm run build` output and inspection of `dist/` | Build logs / [DEPLOYMENT.md](DEPLOYMENT.md) |
| Live deployment | Cloudflare Workers Builds + GitHub Pages fallback workflow + live URL checks | Cloudflare dashboard / GitHub Actions / [DEPLOYMENT.md](DEPLOYMENT.md) |

Detailed test cases and a manual regression checklist for future changes are maintained
in [TESTING_AND_QA.md](TESTING_AND_QA.md).

---

## 10. Risks and mitigations

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RISK-01 | Business facts (prices, fees, numbers, promo dates) change and the site becomes stale. | Medium | High | Centralised data files with comments; dated price entries and promotions; checklist in [CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md) and [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md). |
| RISK-02 | WhatsApp deep link fails or WhatsApp is not installed. | Low | Medium | Sent state provides a “didn't open?” fallback (copy/preview and phone numbers); direct phone links in footer/contact. |
| RISK-03 | Visitor's clock is wrong, showing a promotion too early/late. | Low | Low | Dates use local time; business should not rely on the site as the sole source of promo terms; terms also stated in promotion copy. |
| RISK-04 | Product names resemble trademarks and could cause confusion. | Medium | Medium | Catalogue notice displayed in footer and product pages; no brand logos used; business to confirm wording. |
| RISK-05 | Incorrect or missing business information (e.g. Facebook URL placeholder, unconfirmed editorial collections). | Medium | Medium | Documented in [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md) and [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md); easy to update. |
| RISK-06 | GitHub Pages/base path misconfiguration breaks deep links or assets. | Low | High | Automated base derivation in workflow; sub-path QA verified; fallback in `404.html` + `index.html`. |
| RISK-07 | Dependency vulnerability appears over time. | Medium | Medium | Pinned lockfile, minimal dependency set, `npm audit` gate/periodic review, Dependabot can be enabled. |
| RISK-08 | `/order` details are only in the browser; clearing storage loses the selection. | Medium | Low | `localStorage` persistence; order is always re-confirmable on WhatsApp; no payment taken on site. |
| RISK-09 | Image originals contain customer/phone metadata. | Low | Medium | Original images are not deployed; deployed WebP files were processed; source archive kept out of `public/`. |
| RISK-10 | Wholesale package contents, resale margins or wholesale payment accounts are misstated or change. | Medium | Medium | Flyer-authoritative contents, computed margins with clear estimate caveat, tests in `wholesale.test.ts`, documented discrepancy and confirmation items in [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §1.1 and §5; data isolated in `src/data/wholesale.ts`. |

---

## 11. Future requirements (post-1.0 candidates)

- Periodic refresh of the Google rating summary (`googleReviews.rating`, `count`, `capturedOn`, `listingUrl`) and of `siteConfig.testimonials` as new permissioned reviews are supplied.
- Product descriptions, fragrance families and notes from the business.
- Catalogue notice and collection taxonomy confirmed by the business.
- Admin/content editing or headless CMS if the owner prefers not to edit files.
- Optional stock status/availability hints (with clear “confirmed on WhatsApp” caveat).
- Online payment or deposit (would require a backend/payment provider and out-of-scope review).
- Order prefilling via WhatsApp click-to-chat tracking or a lightweight order log (privacy review required).
- French-language version for bilingual Cameroon.
- Automated browser E2E tests in CI (Playwright) derived from the QA flows.
- PWA offline shell (currently a manifest only; no service worker).

---

## Appendix A — Price and offer reference (effective 28 December 2026)

| Size | Single bottle | Standing multi-buy | Multi-buy per bottle |
| --- | --- | --- | --- |
| 6 ml | 2,000 FCFA | 3 for 5,000 FCFA | 1,666.67 FCFA |
| 10 ml | 3,000 FCFA | 4 for 10,000 FCFA | 2,500 FCFA |
| 15 ml | 4,000 FCFA | — | — |
| 20 ml | 5,000 FCFA | 3 for 13,000 FCFA | 4,333.33 FCFA |
| 30 ml | 8,000 FCFA | 2 for 14,000 FCFA | 7,000 FCFA |
| 50 ml | 13,000 FCFA (10,000 before 1 Dec 2026) | — | — |

**Promotions (as of 28 Dec 2026)**

| Promotion | Dates | Status | Cart behaviour |
| --- | --- | --- | --- |
| One-Year Anniversary Bundles | 12–20 Dec 2026 | Expired — hidden (since 21 Dec 2026) | None (5 × 10 ml rule applied only during the active window; 4 × 3 ml anniversary-only deal informational) |
| Anniversary Sales — An Extra Gift With Every Purchase | 1–12 Dec 2026 | Expired — hidden | None |

**Delivery:** Within Buea 1,000 FCFA; Out of town (Cameroon) 1,500 FCFA; Pickup at Moki's Garage, Buea (Tue–Fri, 9:00–16:00) 0 FCFA. Saturdays only for delivery.

**Wholesale perfume oil (minimum order with bottles, from Dec 2026 flyer)**

| Size | Minimum bottles | Pack price | Per bottle |
| --- | --- | --- | --- |
| 3 ml | 12 | 6,000 FCFA | 500 FCFA |
| 6 ml | 12 | 18,000 FCFA | 1,500 FCFA |
| 10 ml | 10 | 20,000 FCFA | 2,000 FCFA |
| 15 ml | 6 | 18,000 FCFA | 3,000 FCFA |

Without bottles: nozzle bottles available in 100 ml and 50 ml; oil-only orders/pricing via WhatsApp. Delivery nationwide from Buea; timing/cost confirmed on WhatsApp.

**Reseller starter kits (Dec 2026 flyer contents; resale/margin calculated from handwritten Starter Kit plan unit prices)**

| Package | Price | Contents | Suggested resale value | Projected margin |
| --- | --- | --- | --- | --- |
| Bronze (Starter Pack) | 50,000 FCFA | 6 × 3 ml, 10 × 6 ml, 8 × 10 ml, 4 × 15 ml, 2 × 30 ml + pack of packaging plastic | 86,000 FCFA | 36,000 FCFA |
| Silver (Standard) | 75,000 FCFA | 6 × 3 ml, 10 × 6 ml, 10 × 10 ml, 6 × 15 ml, 4 × 30 ml, 2 × 50 ml + zero consultation fee/packaging etc. | 138,000 FCFA | 63,000 FCFA |
| Gold (Pro) | 100,000 FCFA | 10 × 3 ml, 12 × 6 ml, 12 × 10 ml, 8 × 15 ml, 4 × 30 ml, 4 × 50 ml + zero consultation fee/packaging etc. | 182,000 FCFA | 82,000 FCFA |

Suggested buying/selling prices per bottle (handwritten plan): 3 ml 500/1,000; 6 ml 800/2,000; 10 ml 1,500/3,000; 15 ml 3,000/5,000; 30 ml 6,000/8,000; 50 ml 8,000/10,000 FCFA. Projected margins are before delivery/other costs; current pack contents, prices and availability are confirmed on WhatsApp. See [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §1.1 for the older handwritten plan’s differing Silver/Gold quantities and totals.

## Appendix B — Catalogue summary

| Audience | Count | Products |
| --- | --- | --- |
| Women (“For Her”) | 11 | Eden Juicy Apple, Pink Chiffon, Now Women, Victoria Secret Sugar Baby, Victoria Secret Pure Seduction, 212 VIP Women, Yara Candy, Yum Bougie Marshmallow, Lady Million, Baccarat Rouge, Musk Tahara |
| Men (“For Him”) | 11 | 212 Vip Men, 9PM Rebel, Creed Aventus, Hypnotic Poison By Dior, Gucci Rush Men, Amouage Guidance 46, Nebras, Hibiscus Mahajad, Club de Nuit, Bleu de Chanel, Jo Malone Nectar and Honey |
| Unisex | 4 | Oud Dove, Chanel No 5, Armani My Way, Mad About You |
| **Total** | **26** | |

## Appendix C — FAQ content baseline

1. What perfume sizes are available?
2. How do I place an order?
3. Do you deliver outside Buea?
4. Do you have a physical store? *(Answer: No — online boutique; Saturday delivery or pickup at Moki's Garage.)*
5. How do I confirm product availability?
6. What payment methods are accepted?
7. Do you offer custom blends?
8. How can I get help choosing a fragrance?
9. How can I leave a review?
10. Do you sell wholesale or offer reseller starter kits?
11. Can I buy perfume oil without bottles?

Full answers are in `src/data/config.ts` and rendered on `/contact#faq`.

## Appendix D — Glossary of data identifiers

| Identifier | Type | Notes |
| --- | --- | --- |
| `for-her`, `for-him`, `unisex` | Audience collection ids | Map to audiences `women`, `men`, `unisex`; legacy shop URLs accepted. |
| `everyday`, `special-occasions`, `gifts` | Occasion collection ids | Editorial grouping. |
| `fresh-clean`, `sweet-sensual`, `bold-intense` | Mood collection ids | Editorial grouping. |
| `anniversary-bundles`, `anniversary-gift` | Promotion ids | Date-driven. |
| `buea`, `out-of-town`, `pickup` | Delivery method ids | `pickup` is not in `delivery.zones`; handled explicitly in the message builder. |
| `mtn`, `orange` | Payment method ids | Display-only retail payment details in config. |
| `bronze`, `silver`, `gold` | Starter-kit ids | Wholesale package identifiers in `src/data/wholesale.ts`. |
| `momo`, `om` | Wholesale payment method ids | MTN/Orange details printed on the starter-kit flyer (Wholesale page only). |
| `sn-order-v1` | localStorage key | Versioned; changing schema requires a new key or migration. |
