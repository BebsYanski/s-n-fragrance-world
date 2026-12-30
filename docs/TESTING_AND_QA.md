# Testing and Quality Assurance

How correctness is verified: automated static checks and unit tests in CI, plus the
browser QA that was carried out on the built site for the 1.0 release, and a manual
regression checklist for future changes.

---

## 1. Quality gates in CI

The `CI` workflow (`.github/workflows/ci.yml`) and the build job of `Deploy to GitHub
Pages` run on every push to `main`; CI also runs on pull requests.

| Gate | Command | What it checks |
| --- | --- | --- |
| Types | `npm run typecheck` (`tsc --noEmit`) | Strict TypeScript with `noUnusedLocals`, `noUnusedParameters`; covers `src`, `worker` and `vite.config.ts`. |
| Lint | `npm run lint` (`eslint .`) | JS/TS recommended rules, React Hooks rules, React Refresh export rule (passes with zero warnings). |
| Format | `npm run format` (`prettier --check .`, CI only) | Formatting of code, JSON, YAML, Markdown, `index.html`; `.prettierignore` excludes build output, lockfile and generated public assets, `docs` folder. |
| Unit tests | `npm test` (`vitest run`) | 63 tests: pricing (21), discounts (8), custom-blend messages (4), WhatsApp (9), wholesale (5), founders (3), testimonials (3), navigation grouping (2), route SEO/canonical (3) and Worker redirect rules (5). |
| Build | `npm run build` | Type-check, Vite production build, post-build (URL replacement, host fallback, sitemap 35 canonical entries, robots). |
| Dependency audit | `npm audit` (manual/periodic, not wired as a failing CI step) | Zero known vulnerabilities (checked 28 Dec 2026). |

Result at release: all gates pass, `npm audit` reports zero vulnerabilities.

---

## 2. Unit tests (Vitest, Node environment)

Tests run in Node (`vitest.config` inside `vite.config.ts`: `environment: 'node'`,
`include: ['src/**/*.test.ts']`). Dates are injected explicitly (`on = '2026-12-14'` or
dates around boundaries) so results do not depend on the real clock.

### 2.1 `src/lib/pricing.test.ts` — 21 tests

| Group | Tests |
| --- | --- |
| `today` | Returns a local `YYYY-MM-DD` string. |
| `priceFor` | Uses the price list for each size (2,000 / 3,000 / 4,000 / 5,000 / 8,000 / 13,000); applies the 50 ml price change on 1 December 2026 (10,000 on 30 Nov, 13,000 on 1 Dec); reports the next scheduled price change; finds the lowest price across sizes (2,000). |
| Promotions | Start and end dates are inclusive (active on start, on end, upcoming before, expired after); hides expired promotions and features the active one; lists upcoming promotions after active ones and never expired; counts whole days left; formats date ranges. |
| `cartTotals` | Prices single bottles with no savings; applies standing multi-buys across mixed fragrances of the same size; uses the 4 × 10 ml multi-buy for four bottles; applies the active anniversary 5 × 10 ml rule only while it runs (10,000 inside 12–20 Dec; 13,000 on 21 Dec); applies the 3 × 20 ml and 2 × 30 ml rules; finds the cheapest combination for larger quantities; prices 50 ml at the current price; ignores unknown products; combines sizes independently. |
| `multiBuySaving` | Calculates the saving for a standing offer. |
| `fcfa` | Formats amounts with thousands separators. |

### 2.2 `src/lib/whatsapp.test.ts` — 9 tests

| Group | Tests |
| --- | --- |
| `buildOrderMessage` | Lists products, sizes, quantities and prices; adds multi-buy savings and delivery to the total; uses the 1,500 FCFA out-of-town fee; explains pickup clearly as a pickup point with no fee; labels optional instructions safely; includes an active website-offer line, subtotal after offer and discounted total; ignores expired or unknown codes. |
| Links | Builds an encoded `wa.me` link; prefixes quick messages with the business name. |

### 2.3 `src/lib/wholesale.test.ts` — 5 tests

| Group | Tests |
| --- | --- |
| Wholesale price list | Four minimum-order rows (3/6/10/15 ml) with pack prices 6,000 / 18,000 / 20,000 / 18,000 FCFA and per-bottle equivalents. |
| Starter kits | Bronze 50,000, Silver 75,000 and Gold 100,000 FCFA with the flyer bottle counts; derived resale values 86,000 / 138,000 / 182,000 and projected margins 36,000 / 63,000 / 82,000 FCFA. |
| Reseller unit prices | Suggested buying/selling prices for 3–50 ml from the handwritten plan and `suggestedSellingPrice()` lookups. |

### 2.4 `src/lib/discounts.test.ts` — 8 tests

Covers inclusive campaign dates, case-insensitive code normalisation/lookup, featured active campaign and expiry hiding, validation reasons (`invalid`/`upcoming`/`expired`), whole-FCFA percentage calculation, optional minimum subtotal and maximum cap, before/after totals from `applyVisitorDiscount()`, and ignoring unknown/expired/ineligible codes.

### 2.5 `src/lib/customBlend.test.ts` — 4 tests

Checks that the custom-blend WhatsApp message includes all supplied preferences and bottle size, asks for confirmation of price/availability without inventing any FCFA figure, omits empty optional fields, handles an unchosen size in the preview and supports both 30 ml and 50 ml.

### 2.6 `src/data/founders.test.ts` — 3 tests

Checks the two supplied profiles (names and roles), the founder founding date/milestones
(`12 December 2025`, over 5,000 ml, more than 300 clients) and that each portrait path
points to an existing 4:5 WebP under `public/` with alt text containing the person's name.

### 2.7 `src/data/testimonials.test.ts` — 3 tests

Checks that at least six permissioned Google reviews have non-empty names/quotes, ratings between 1 and 5 and `source: 'Google'`; that the 4.9 / 26 summary, capture date and public Google Maps listing URL are consistent with the displayed list; and that no review is duplicated.

### 2.8 `src/lib/seo.test.ts` — 3 tests

Checks `canonicalPageUrl()` strips query strings and hashes, removes trailing slashes from
non-root routes and preserves the root slash with the canonical origin.

### 2.9 `src/lib/canonical.test.ts` — 5 tests

Checks `canonicalRedirectUrl()` redirects HTTP apex, `www` and the legacy `workers.dev`
host to `https://snfragranceworld.com/` preserving path/query, leaves canonical HTTPS
untouched, and ignores localhost, preview deployments and GitHub Pages.

Run with `npm test` (one-off) or `npm run test:watch` while developing.

---

## 3. Browser QA — route sweep

Method: the production build was served locally (`vite preview` on `127.0.0.1:4173`) and
driven in headless Chrome via the DevTools Protocol (raw CDP over Node 22's built-in
WebSocket, no external dependencies). The harness scrolls through each page to trigger
lazy images and reveal animations, then asserts:

- no console errors (including `Log.entryAdded` errors and uncaught exceptions),
- no broken images (`complete && naturalWidth === 0`),
- no horizontal overflow (`scrollWidth <= clientWidth`),
- expected page title and `h1`.

**Routes tested (13):** `/`, `/shop`, `/fragrance/baccarat-rouge`, `/collections`,
`/sizes-prices`, `/offers`, `/offers#website-offer`, `/custom-blends`, `/wholesale`,
`/about`, `/contact`, `/order`, `/does-not-exist` (unknown path → Not Found page). The
earlier sweep also covered `/shop?audience=women` and `/fragrance/vs-sugar-baby`
(photo-less product → illustrated fallback).

**Viewports:** desktop 1440×900 and mobile 390×844 (device metrics emulation).

**Result (30 Dec 2026, previous sweep):** 13 routes × 2 viewports (26 checks) passed — 0
console errors, 0 failed requests, 0 broken images, 0 horizontal overflow, exactly one
`h1` per page, route-aware canonical matched the current route, and each route rendered
the fixed `WhatsAppFab`. The visitor campaign has since been paused; no offer bar or
offer-code entry should appear until a campaign is configured. The targeted new-feature
pass at the time also verified:

- **Offer flow:** `/?offer=SNWEB5` persists the code; the bar shows “Offer applied”; a
  10 ml Pink Chiffon order at 3,000 FCFA gets a −150 FCFA offer line, 2,850 FCFA subtotal
  after offer and 3,850 FCFA total with Buea delivery; the WhatsApp preview includes
  `Website offer (SNWEB5, 5%): −150 FCFA`, `Subtotal after offer: 2,850 FCFA` and
  `Total: 3,850 FCFA`; invalid/removed codes show the inline alert/notice correctly;
  banner dismissal persists in localStorage; no personal data is stored (only the code
  string and dismissed campaign id).
- **Sticky WhatsApp:** fixed on every route, hidden when the cart drawer is open, and on
  390×844 raised above both the mobile order bar (23 px gap) and the order-review send
  bar (no overlap). The mobile order bar shows the discounted subtotal (2,850 FCFA) and
  the drawer shows the “Website offer (SNWEB5, 5%)” row with the same subtotal.
- **Custom blends:** empty submit shows two `role="alert"` validation errors and does not
  open WhatsApp; a filled form updates the live preview and submit opens a `wa.me` link
  containing the size, families, occasion, intensity, notes and active offer code; no
  blend price is shown; mobile layout has no overflow.
- **Micro-interactions:** reduced-motion emulation hides the WhatsApp pulse ring and logo
  shine.
- **Testimonials:** Home `#reviews` renders the 4.9 / 26-review summary (link to the
  Google Maps listing with `cid`, descriptive `aria-label`), nine review cards with
  star-row labels (seven 5★, two 4★), verbatim names/quotes and “Google review” source; no
  raw screenshots or videos are embedded. Headless-Chrome screenshots at 1440×900 and
  390×844 were reviewed; 0 console errors, 0 horizontal overflow and no broken layout.

After the pass, the mobile order-bar subtotal was aligned with the discounted subtotal
and the offers-page expectation was rechecked with an already-applied code.

**Result (28 Dec 2026):** all 13 routes × 2 viewports passed — 0 console errors, 0 broken
images, 0 horizontal overflow, correct titles and `h1` headings. The sweep scrolls the
page and the horizontal collections row so lazy-loaded below-the-fold images are loaded
before checking. Full-page screenshots were reviewed for layout and copy issues over the
two QA passes, which led to fixes including: hiding the “Shop now” button on mobile where
it crowded the header; full-bleed hero image alignment; mobile Special Offers flyer shown
inline below the heading instead of under text; removing the duplicated hero image from
the Unisex collection tile; and, for the wholesale page, `min-w-0` on grid/reveal
wrappers, shorter kit CTA labels and a flexible resale table so there is no horizontal
overflow down to 320 px.

**Additional targeted checks (28 Dec 2026):**

- **Viewport overflow sweep:** `/wholesale` checked at 320, 360, 390, 768, 1024, 1280
  and 1440 px; `/` at 390/1280/1440 and `/shop`, `/contact`, `/offers`, `/sizes-prices`
  at 390 px — no horizontal page overflow, no clipped CTAs.
- **Content and links:** `/wholesale` contains the price-list tiers, Starter Kit card
  contents, suggested resale values (86,000 / 138,000 / 182,000 FCFA), flyer Mobile Money
  accounts (Moses Tumbu / Manebo Daniel) and the online-only notice; every order CTA
  opens `wa.me/237652279222` with the expected pre-filled message. `/contact` shows the
  third phone (`694 695 314`) and the two new FAQ entries; `/offers` hides the expired
  anniversary promotion and links to `/wholesale`.
- **Screenshot review:** `/wholesale` and the Home wholesale teaser reviewed at desktop
  and mobile widths.

---

## 4. Browser QA — interaction flows (61 checks)

Method: same headless Chrome/CDP harness against the production build, using real clicks,
keyboard events (Escape), native value setters + input events for React-controlled
fields, and DOM/localStorage assertions. Result: **all 61 checks passed**.

| Flow | Coverage |
| --- | --- |
| **A. Order selection → drawer → review → WhatsApp** | Shop shows 26 fragrances; “Add to order” opens the “Your order” dialog; drawer shows 1 bottle / 3,000 FCFA; Escape closes it; adding more builds 4 × 10 ml across two fragrances and applies the multi-buy (12,000 list → 10,000 subtotal, −2,000 savings) with both quantity steppers at 2; “Review order” navigates to `/order`; order lists the fragrance; summary shows 10,000 + 1,000 delivery = 11,000 FCFA; sending without a delivery location is blocked with the inline alert and stays on `/order`; message preview contains both products, quantities, savings, total and placeholder location; selecting pickup removes the location field and fee (total 10,000) and shows pickup in the summary; returning to Buea and entering name/location/instructions updates the preview; sending shows the “Order sent to WhatsApp” state; “Clear order & go home” empties `localStorage` and returns to `/`. |
| **B. Shop filters, search, sort, URL state** | `/shop?collection=sweet-sensual` shows “Sweet & Sensual” with 13 fragrances and marks the collection pressed; audience tab writes `?audience=men` with “Men's Fragrances” (11 fragrances); search writes `q=aventus` and shows only Creed Aventus; a non-matching term shows the empty state; “Clear filters” resets URL and shows 26; legacy `?collection=for-her` resolves to Women's Fragrances with “For Her” selected; `?sort=price-asc` reflected in the select; `/shop?q=oud` shows only Oud Dove. |
| **C. Product detail** | `baccarat-rouge` heading and “For Her · Perfume oil”; selecting 30 ml shows 8,000 FCFA and the multi-buy hint “any 2 × 30ml for 14,000 FCFA”; quantity 2 shows 16,000 FCFA; direct WhatsApp link carries product, 30ml, qty 2 and 8,000 FCFA each; adding to order uses 30 ml × 2 and applies 2 for 14,000 (−2,000 savings); related products show 4 items; unknown product shows “Fragrance not found”; `oud-dove` shows 50 ml at 13,000 FCFA with no stale “price becomes” notice. |
| **D. Mobile (390×844)** | Desktop “Shop now” hidden; hamburger opens the “Menu” dialog and locks body scroll; Escape closes it and restores scrolling; mobile order bar shows “View order · 2 bottles · 14,000 FCFA”; “Filter” opens the “Filters” dialog; selecting “Gift Selections” updates URL to `?collection=gifts` and the button to “Show 26”; closing the sheet keeps the 26 filtered results. |
| **E. Contact, FAQ, anchors** | No placeholder/email text on Contact; “Moki's Garage, Buea” alongside “Pickup point only”; Google review link present; MTN and Orange numbers and merchant code present; second FAQ item starts collapsed and expands on click with its answer; FAQ includes the physical-store question and online-only answer naming Moki's Garage; direct `/contact#faq` scrolls to FAQ (section near top of viewport); footer “Payment methods” navigates to `/contact#payment` and scrolls to the payment section; submitting the empty inquiry form shows the validation error. |
| **F. Persistence and sanitisation** | Selection persists across reload on `/order`; corrupted JSON in `sn-order-v1` does not crash and renders the empty order state; injected lines with an unknown product, invalid size, valid line and negative quantity keep only the single valid line. |
| **G. Offers and sizes** | On 17 Dec 2026 `/offers` showed the active “One-Year Anniversary Bundles” and hid the expired “An Extra Gift With Every Purchase” (live expiry “3 days left”); on 28 Dec 2026 both expired promotions are hidden and the page states no limited-time offer is running. `/sizes-prices` shows 50 ml at 13,000 FCFA and the 2-for-14,000 bundle; selecting 50 ml in the price table updates the selected-size summary. |
| **H. Wholesale** | `/wholesale` price-list tiers, kit cards (Bronze/Silver/Gold), resale table, flyer images, wholesale payment details and WhatsApp links verified at desktop and mobile widths; Home teaser, header/footer link and `/offers`–`/sizes-prices` links present; no cart items created from wholesale CTAs. |
| **Errors** | No console errors during the final flow. |

The harnesses were ad-hoc scripts created for the rebuild and were not committed to the
repository; they depend on current copy and the real date (e.g. “3 days left”). See
[LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md) for the recommendation to port
these flows to a committed Playwright suite with a mocked clock.

---

## 5. Sub-path and SPA fallback QA

To validate GitHub Pages project hosting before going live:

1. Built with `BASE_PATH=/s-n-fragrance-world/` and
   `SITE_URL=https://bebsyanski.github.io/s-n-fragrance-world/`.
2. Inspected `dist/index.html`: canonical, favicon, manifest, component script, `og:image`
   all carry `/s-n-fragrance-world/` or the full site URL; no `__SITE_URL__` remains;
   `dist/404.html` has `var base = "/s-n-fragrance-world/"`; sitemap `<loc>` entries use
   the public URL.
3. Served `dist/` from a small Node server under `/s-n-fragrance-world/` that returns
   `404.html` with status 404 for any missing path (mimicking GitHub Pages).
4. Headless Chrome checked direct loads of: `/`, `/shop`,
   `/shop?audience=women&sort=popular`, `/fragrance/oud-dove`, `/collections`,
   `/contact#faq`, `/order`, and `/missing-page`. All landed on the correct URL with the
   expected heading, 0 broken images and no script errors (the intermediate 404 for the
   fallback HTML is expected). Client-side navigation to `/collections` and
   `/shop?audience=men` under the base path was also verified.

The final live deployment was additionally checked at the public URL (see
[DEPLOYMENT.md](DEPLOYMENT.md) §6).

### 5.1 Cloudflare build verification

Cloudflare is the recommended host because some Cameroonian mobile carriers route
`github.io` poorly. The Cloudflare Workers build was verified locally:

1. Ran `WORKERS_CI=1 BASE_PATH=/ SITE_URL=https://snfragranceworld.com/ npm run build`.
2. Confirmed `dist/_headers` contains the cache/security headers, and `dist/404.html` and
   `dist/_redirects` are absent. `npx wrangler deploy --dry-run` validates the
   `wrangler.toml` Worker entrypoint (`main = "worker/index.ts"`), `ASSETS` binding and
   `[assets]` configuration.
3. Confirmed canonical, Open Graph, JSON-LD (including `foundingDate`, `founder`,
   `member`), sitemap (35 canonical URLs) and robots use
   `https://snfragranceworld.com/` and no `__SITE_URL__` remains.
4. The `CF_PAGES=1` variant was also verified: `dist/_redirects` contains
   `/* /index.html 200`, `dist/_headers` exists, and `dist/404.html` is absent.
5. Served the build locally (`npm run preview`) and confirmed `/`, `/shop`,
   `/shop?audience=men`, `/fragrance/baccarat-rouge`, `/contact#faq` render. Deep-link
   routing itself is provided by Cloudflare (`not_found_handling`), so after connecting
   the Worker in Cloudflare (see [DEPLOYMENT.md](DEPLOYMENT.md) §5.1) the live checks in
   §6.1 of that document — including a real mobile-data test in Cameroon — must be run.
6. Verified the live custom domain and redirects (HTTP apex, `www` and legacy
   `workers.dev` return 301 to `https://snfragranceworld.com/` preserving path/query)
   and public founder/partner image URLs.

---

## 6. Manual regression checklist (for future changes)

Run `npm run format && npm run typecheck && npm run lint && npm test` and
`BASE_PATH=/s-n-fragrance-world/ SITE_URL=https://bebsyanski.github.io/s-n-fragrance-world/ npm run build`,
then `npm run preview` and verify in a browser at mobile (≈390 px) and desktop (≥1280 px)
widths:

**Global**

- [ ] Header, announcement bar (when a promotion is active), footer, logo, fonts loaded without network errors to third-party domains.
- [ ] Navigation links, active states, mobile menu open/close (link, Escape, X), scroll lock.
- [ ] Skip link appears on first Tab; focus rings visible on dark and light surfaces.
- [ ] No horizontal scrollbar at 320, 360, 390, 768, 1024, 1280, 1440 px.

**Shop and product**

- [ ] All 26 products show; counts per audience (11/11/4) and collections are correct.
- [ ] Audience/collection/search/sort update the URL and survive reload; legacy `for-her`/`for-him` links resolve.
- [ ] Size and budget filters combine correctly; empty state and Clear filters work.
- [ ] Product sizes/prices reflect `catalog.ts`; upcoming price notice appears only before its date; multi-buy hint matches `MULTI_BUY`.
- [ ] Photo-less products show the illustrated bottle, not a broken image.
- [ ] Related products (4, same audience) and “Fragrance not found” for bad ids.

**Order**

- [ ] Add from card and product page opens the drawer; badge count and mobile bar match.
- [ ] Drawer quantities/remove update totals; multi-buy savings appear for mixed same-size bottles; active promo rule applies only within its dates (test by changing system date or unit tests).
- [ ] Reload keeps the selection; `localStorage` corruption and invalid lines are tolerated.
- [ ] `/order` empty state when no items; delivery requires location; pickup hides location and fee.
- [ ] Website offer: apply/dismiss bar, `?offer=SNWEB5`, copy/apply on `/offers#website-offer`; invalid code errors, valid code applies −5% to the retail subtotal (not delivery), remove works, totals match in drawer, mobile bar, order summary and preview; expired/unknown codes are ignored.
- [ ] Preview text matches the actual `wa.me` link text; sending shows sent state; review link works; clear order empties storage.

**Content pages**

- [ ] Home sections render; featured shows 4; testimonials show the 4.9 / 26 summary link and nine real star-rated Google reviews, with Google review and WhatsApp feedback CTAs; no invented quotes or raw screenshot UI.
- [ ] Offers page lead promo, days left, upcoming/expired logic, flyer layout mobile/desktop; website-offer section (`#website-offer`) copy/apply/terms; standing bundles correct.
- [ ] Custom blends page: hero/how-it-works, required scent-family/notes and bottle-size validation, live preview, copy button, WhatsApp hand-off, no invented prices, mobile layout; Home/About/Shop/Contact/Footer links present.
- [ ] Sticky WhatsApp is visible everywhere, hidden with the drawer open, raised above mobile order and order-review bars, and has no conflicting overlap at 320/390/768/1440 px.
- [ ] Sizes & prices table selection, bundle savings, 50 ml price.
- [ ] Contact: phones (`tel:`), WhatsApp, TikTok, Facebook, Google review link; delivery, pickup-only wording, payment details; FAQ accordion and `#faq`/`#payment`/`#delivery` deep links; inquiry form validation and WhatsApp message.
- [ ] About copy and images, including `/about#team` founder/partner profiles, stats, descendant portraits and Home founders teaser link.
- [ ] `/` includes the Home founders teaser; `/about#team` scrolls to the team section.
- [ ] Wholesale: price list rows, flyer images, Bronze/Silver/Gold contents and computed resale/margin values (86,000/36,000, 138,000/63,000, 182,000/82,000), wholesale Mobile Money accounts, retail-payment link, WhatsApp pre-filled messages, Home teaser and footer/nav links.
- [ ] Contact phones include `694 695 314`; FAQ includes wholesale/starter kits and oil-without-bottles entries.

**SEO / build**

- [ ] `document.title`, meta description, canonical and `og:url` change per route; query strings/hashes are stripped from canonical URLs.
- [ ] `dist/index.html` has public URLs (no `__SITE_URL__`), JSON-LD `OnlineStore` valid JSON with `foundingDate`, `founder` and `member`.
- [ ] `sitemap.xml` contains the 9 static routes + 26 product URLs (35 entries), no filtered shop query URLs; `robots.txt` points to the sitemap.
- [ ] Deep link to a product and a query URL works on the deployed host (Cloudflare SPA fallback; GitHub Pages via `404.html`).
- [ ] Canonical-host redirects: HTTP apex, `www` and legacy `workers.dev` → `301` to `https://snfragranceworld.com/` with path/query preserved.

**Post-deploy**

- [ ] Deploy workflow green; live URL root, deep links, `sitemap.xml`, `robots.txt`, `og-image.jpg` and founder portraits load over HTTPS on `https://snfragranceworld.com/`.
- [ ] Legacy `workers.dev` and `www` hosts redirect to the canonical apex; no duplicate 200 pages.

---

## 7. Test data and edge cases worth preserving

- Date boundaries: 50 ml price changes on `2026-12-01`; anniversary promo starts
  `2026-12-12`, ends `2026-12-20` (inclusive), expired `2026-12-21`; gift promo ended
  `2026-12-12`.
- Quantities 1, 2, 3, 4, 5, 6, 10, 99; unknown product ids; invalid sizes; corrupt JSON;
  negative/zero/non-integer quantities.
- Delivery methods: `buea`, `out-of-town`, `pickup`; empty name/instructions; location
  with special characters (encoded in the URL, displayed as text).
- Legacy collection aliases: `women`, `for-her`, `men`, `for-him`, `unisex`; hidden or
  unknown collection ids.
- Base paths: `/` and `/s-n-fragrance-world/`.

---

## 8. Known QA gaps

- No automated component/DOM tests in the repository; browser QA must currently be re-run
  with Playwright or manually.
- No automated accessibility audit (axe/Lighthouse) in CI; manual keyboard and semantic
  checks were done during the build.
- No visual regression snapshots.
- Browser QA was performed in Chrome (headless); Safari/iOS and Firefox were not automated
  (the code uses standard, well-supported APIs: `useSyncExternalStore`, `IntersectionObserver`
  via framer-motion, WebP images, CSS grid/flex, `history.replaceState`).
- The date-dependent QA assertion (“3 days left”) is tied to 17 Dec 2026; unit tests use
  injected dates and are stable.
