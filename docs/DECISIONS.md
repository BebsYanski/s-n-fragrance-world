# Architecture Decision Records (ADRs)

Each record captures a significant decision: the context, what was decided, the
consequences, and alternatives considered. Format is a lightweight Nygard-style ADR. Status
is **Accepted** unless noted.

---

## ADR-001 — Rebuild the Magic Patterns export as a single React SPA rather than patch the screen files

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The initial material was a Magic Patterns export: separate `.screen`/`.design`
folders each with its own entry, mock pages, placeholder email, a hard-coded preview date
for prices, duplicated layout chrome, inline Tailwind CDN usage, non-routed navigation and
no build, test, lint or deployment setup. Several screens shared state only by copy-paste.

**Decision.** Rebuild the storefront cleanly in `src/` as one React + Vite application with
a shared shell, React Router routes, typed data modules and a single source of pricing
logic. Discard the screen-export scaffolding and legacy page folders (kept outside the
repository as a backup during migration).

**Consequences.** Clean, testable codebase and real URLs; the visual language (colours,
typography, section ideas) of the design export is preserved. Legacy screen files cannot be
diffed against the new code; the audit and migration record lives in
[AUDIT_AND_MIGRATION.md](AUDIT_AND_MIGRATION.md).

**Alternatives considered.** Patching each screen in place (rejected: duplicated logic,
inconsistent state, no routes); adopting a framework with SSR (rejected: hosting constraint
and no backend, see ADR-002).

---

## ADR-002 — Static SPA with no backend; orders are handed off to WhatsApp

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** S & N sells conversationally on WhatsApp, confirms availability manually,
takes Mobile Money payment after confirmation and delivers on Saturdays. The business has
no payment gateway, no product database and no technical staff. GitHub Pages is the target
host and provides static hosting only.

**Decision.** The site is a static bundle. It collects an order selection and customer
details in the browser, builds an itemised WhatsApp message and opens
`https://wa.me/237652279222?text=…`. The page states clearly that sending the message does
not confirm the order and that S & N confirms availability on WhatsApp. No personal data
is sent to or stored by the site.

**Consequences.** Zero hosting cost and minimal operational risk. No stock reservation,
no order records, no payment on site. Expired promotions and prices are enforced only on
the client and depend on the device date. Conversation history remains in WhatsApp where
the business already works. Future order storage would require a backend or BaaS (ADR-012
bounds the impact).

**Alternatives considered.** WhatsApp Business API integration (requires Meta approval,
tokens, server and cost); hosted checkout/Stripe (not viable for the business's Mobile
Money workflow and would add heavy compliance); Google Forms/Links (poor UX and no
integration with volatile pricing).

---

## ADR-003 — Typed TypeScript data modules as the content layer (CMS substitute)

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The business needs to change prices, products, promotions, contact details,
delivery fees and FAQ answers without a redesign. A headless CMS adds accounts,
infrastructure, build webhooks and monthly cost for a single small catalogue.

**Decision.** Keep all content in `src/data/` as typed modules: `catalog.ts` (products,
sizes, multi-buy, audiences), `collections.ts`, `promotions.ts`, `config.ts`, `images.ts`.
Components never hard-code prices, phone numbers, fees or dates. Comments explain the
source of each fact and editing rules.

**Consequences.** Content changes go through git and the deploy pipeline; a non-technical
owner either edits files through GitHub's web editor or asks a maintainer. TypeScript
catches schema mistakes at build time. There is no preview environment beyond local
development and PR builds.

**Alternatives considered.** JSON content files (fewer type guarantees and weaker
co-location of helpers); a headless CMS (over-engineered for this scale; revisit if
editing frequency or staff changes justify it).

---

## ADR-004 — Keep `catalog.ts` import-free so the build script can read it directly

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** `scripts/postbuild.mjs` generates `sitemap.xml` from the product catalogue
and collection tags. Duplicating the product list in the script would drift.

**Decision.** `src/data/catalog.ts` has no imports and uses only erasable TypeScript
syntax, so Node 22 (≥ 22.18, type stripping enabled by default) can `import()` it directly
from the post-build script. Product image paths live in `src/data/images.ts` because they
need `import.meta.env.BASE_URL`. `package.json` `engines.node` is set to `>=22.18.0`.

**Consequences.** Single source of truth for the sitemap and no extra build tool; the build
requires Node 22.18+. Scripts that import TypeScript are a documented exception, not a
pattern for app code.

**Alternatives considered.** A separate JS data file shared by app and script (loses TS
typing or requires JSDoc); a JSON catalogue (awkward for helper functions and typed
unions); generating the sitemap in the browser (search engines need a static file).

---

## ADR-005 — Live-date, date-driven pricing and promotions (no preview date)

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** Prices change (50 ml moved to 13,000 FCFA on 1 December 2026) and the business
runs dated promotions (anniversary bundles 12–20 December 2026; an earlier 1–12 December
gift promotion). The legacy export used a hard-coded `previewDate` of 2026-12-14, which
would freeze the site in the past.

**Decision.** Every price and promotion carries ISO dates. `priceFor(ml, on = today())`
selects the latest price entry whose `from` date is on or before `on`. Promotions are
`upcoming`, `active` or `expired` with **inclusive** start and end dates; expired
promotions are filtered from all pages and their cart rules are ignored. All functions
accept an injectable `on` date so tests are deterministic; the app uses the visitor's
local date from `today()`.

**Consequences.** The site stays correct with no scheduled deploys: on 21 December the
anniversary promotion disappears automatically and the 50 ml price shows 13,000 FCFA.
Changing a promotion requires a code edit before its dates. Visitors with incorrect device
dates may see slightly different active promotions.

**Alternatives considered.** Keeping a preview date flag (rejected: risk of shipping a
frozen site); computing promotion status server-side (no server); storing only a boolean
“active” flag (requires a deploy to flip at the right moment).

---

## ADR-006 — Cart totals via per-size dynamic programming across mixed fragrances

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** Multi-buy offers are “any N bottles of the same size” and can mix fragrances
(e.g. 2 × 10 ml Pink Chiffon + 2 × 10 ml Baccarat Rouge qualifies for 4 × 10 ml for
10,000 FCFA). During a promotion an extra rule applies (5 × 10 ml for 10,000 FCFA). At
larger quantities the cheapest combination may mix rules and single bottles (e.g. 5 × 10 ml
during the anniversary should use the 5-bottle rule, not 4 + 1).

**Decision.** `cartTotals(lines, on)` aggregates quantities per bottle size across all
fragrances, collects all standing rules plus active promotional `cartRule`s for that size,
and runs a small DP: `best[n] = min(best[n-1] + unit, best[n-q] + bundlePrice)` for
`n = 1..qty`. It returns list total, subtotal, savings and the applied rules. The same
function powers the drawer, the order summary, the mobile order bar and the WhatsApp
message.

**Consequences.** Optimal pricing for any quantity up to 99 per line with negligible
compute. The DP state is one-dimensional and easy to unit-test. Rule labels are shown so
customers understand how a price was reached. A future “buy X get Y free” rule would need
generalisation.

**Alternatives considered.** Greedy application of the largest bundle (can be sub-optimal
when rules overlap); independent per-line discounts (wrong, because mixing fragrances is
allowed); not applying promotional rules in the cart (customers would see higher prices
than advertised).

---

## ADR-007 — Module-level external store persisted to `localStorage` with sanitisation

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The order selection is touched by the header, product cards, product detail,
drawer, mobile bar and order page. It must survive reloads. Fast Refresh and lint rules
dislike mixing React context and non-component exports in one file.

**Decision.** `src/lib/cart.ts` holds a module-level state (`lines`, `open`, `lastAdded`)
with a listener set, exposed through `useSyncExternalStore`. Every mutation writes the
lines to `localStorage` under the versioned key `sn-order-v1`; failures are swallowed.
On load, `sanitise()` validates the parsed structure, drops unknown products, invalid
sizes, non-finite or non-positive quantities, floors quantities and caps them at 99; a
JSON parse error yields an empty selection.

**Consequences.** No provider tree; all subscribers update synchronously. Any page can call
`cart.add()` and open the drawer. Data persists only in that browser profile; clearing
storage loses the selection (acceptable because nothing is ordered until WhatsApp). The
versioned key allows a future schema migration by changing the key or adding a converter.

**Alternatives considered.** React Context + reducer (more boilerplate and re-render
scope); URL-encoded cart state (too long for many items and leaks into history); session
storage only (loses selection on tab close); IndexedDB (unnecessary).

---

## ADR-008 — GitHub Pages hosting with Actions, parameterised base path and 404-based SPA fallback

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The repository is public on GitHub. GitHub Pages is free, HTTPS-enabled, and
deploys through Actions. A project site is served under `/<repo>/`, and Pages has no
server-side rewrites for SPA routes (direct visits to `/shop` would 404).

**Decision.**

- Build with Vite `base` from `BASE_PATH` (default `/`); `BrowserRouter` uses
  `basename` derived from `import.meta.env.BASE_URL`.
- Public image URLs go through `asset()` in `src/data/images.ts`.
- The deploy workflow derives `BASE` from the repository name (root for
  `<owner>.github.io`) and `SITE_URL` from `https://<owner>.github.io<base>`, then runs
  the build.
- `scripts/postbuild.mjs` writes `404.html` containing a redirect script that rewrites
  unknown paths to `<base>?/<route>`; an inline script in `index.html` restores the real
  URL before the router boots. Verified against a local server that mimics Pages' 404
  behaviour for deep links, query strings and anchors.
- The post-build injects the public site URL into canonical, Open Graph, Twitter and
  JSON-LD tags and generates `sitemap.xml` and `robots.txt`.

**Consequences.** No server cost, no secrets, no CORS. Deep links work but return HTTP 404
status on first load (the classic Pages method), which is acceptable for SEO in practice
but not ideal; a custom domain with a host offering rewrites would be cleaner. Switching
to a custom domain or root hosting means setting `BASE_PATH=/` and `SITE_URL`, and a
`CNAME` record.

**Alternatives considered.** Hash routing (`/#/shop`; rejected: ugly, worse SEO, breaks
clean URLs); Netlify/Vercel/Cloudflare Pages with `_redirects` (viable, but user asked for
GitHub and Pages is sufficient); pre-rendering every route to static HTML (more SEO-robust
but adds SSG tooling for a small site; possible later).

---

## ADR-009 — Rebuild the brand identity in code and curate the real photographs into WebP

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The business supplied 84 real photographs and flyers (labels, bottle shots,
promotion flyers, price lists) in `Images/`. They were large, inconsistently named, had
copies/duplicates and included WhatsApp metadata. The logo appears inside flyer photos.

**Decision.**

- Archive all 84 originals untouched in `assets/source-images/` (not part of the deployed
  site, excluded from `public/`).
- Select 36 images the site actually needs, resize to display-appropriate dimensions
  (products ≈ 700 px wide, collections ≈ 810–900 px, hero 1600 px), convert to WebP and
  place them under `public/images/`. The mapping between each deployed file and its
  original was verified perceptually (all cosine matches 1.000) and is recorded in
  [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).
- Recreate the logo as a lightweight SVG + type lockup in `Logo.tsx` from the flyers
  (serif “S&N”, gold italic ampersand, line-art bottle mark, “FRAGRANCE WORLD”, script
  tagline) instead of cropping a low-resolution photo.
- Provide an illustrated, unbranded `BottleArt` fallback tinted per product for the 10
  products that have no photograph.
- Reuse collection imagery thoughtfully (e.g. the unisex collection uses the two-roll-on
  gallery photo rather than repeating the hero image).

**Consequences.** The deploy bundle stays small (≈ 4 MB total in `dist/`), pages load
quickly and every displayed photo is genuinely from the business. Some source photos are
shared by several placements (e.g. WA0060 for `about-wide` and `everyday`). Product bottles
without photos look stylised and clearly illustrative, not fake products. Image conversion
is a manual design step; there is no automated pipeline from `assets/source-images` to
`public/images`.

**Alternatives considered.** Serving originals (too large, HEIC/JPEG mix, metadata); a
photo gallery of all 84 images (noise for shoppers; six curated gallery shots are kept in
the manifest for future use); cropping the logo from a flyer (blurry, inconsistent
backgrounds).

---

## ADR-010 — Self-hosted fonts, Tailwind v4 design tokens and restrained motion

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The brand look is editorial: warm ivory, near-black ink, champagne gold,
high-contrast serif display type paired with geometric sans body type. The site must not
depend on third-party requests, and motion should feel premium without hurting
accessibility or performance.

**Decision.** Use Tailwind CSS v4 with semantic tokens declared in `@theme`
(`ink`, `ink-2`, `ink-3`, `gold`, `gold-soft`, `gold-deep`, `ivory`, `cream`, `sand`,
`taupe`, `body`, `muted`, `bronze`, `whatsapp`, `danger`, fonts, `ease-luxe`). Import
latin-only `@fontsource` CSS for Cormorant Garamond and Jost in `main.tsx` so Vite bundles
the WOFF2 files. Use framer-motion only for subtle reveals, overlay fade/slide and badge
pop, and neutralise motion globally under `prefers-reduced-motion: reduce`. Button styling
is centralised in `buttonStyles.ts` so links and buttons can share it; `Buttons.tsx`
exports only components (satisfies the React Refresh lint rule).

**Consequences.** Consistent visual language and zero third-party font requests. Latin
subsets mean non-Latin glyphs are not available (copy is English). Tailwind v4 keeps
configuration in CSS rather than `tailwind.config.js`.

**Alternatives considered.** Google Fonts `<link>` (third-party dependency, privacy);
a component library such as MUI/Chakra (would fight the bespoke editorial design); CSS
animations only (fine, but framer-motion gives cleaner exit animations for overlays).

---

## ADR-011 — Two-layer testing: Vitest for pure logic, Chrome DevTools Protocol sweeps for the built site

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The critical correctness risks are money calculations, promotion dates and
message content, plus layout/interaction breakage across mobile and desktop after the
rebuild. The project started without any test tooling and adding a heavy E2E framework to
CI was not justified for a static site with no backend.

**Decision.**

- Business logic in `src/lib/pricing.ts` and `src/lib/whatsapp.ts` is pure and covered by
  Vitest in a Node environment (28 tests): dated prices, upcoming price, promotion
  status/features/ordering/days left/date formatting, cart totals (single, multi-buy
  mixed, active vs expired promo rule, 20/30 ml rules, non-trivial combinations, 50 ml
  price, unknown products, independent sizes), multi-buy saving, currency formatting, and
  message building for delivery/pickup/savings/instructions plus link construction.
- The built site is verified in headless Chrome via raw CDP scripts: a route sweep (12
  routes × desktop 1440×900 and mobile 390×844, failing on console errors, broken images,
  horizontal overflow or wrong heading), a 61-check interaction flow (cart, pricing,
  drawer, order validation, preview, sent state, URL filters, search, sorting, legacy
  aliases, product detail, mobile menu/filter sheet, FAQ, anchors, persistence
  corruption, offers expiry, size table), and a sub-path/404-fallback check against a
  Pages-like server.
- CI runs typecheck, lint, format check, unit tests and build on every PR and push to
  `main`.

**Consequences.** Pricing and message regressions are caught cheaply; the browser QA is
thorough for the release but the CDP scripts are ad-hoc (kept outside the repo, tied to
the current copy and date) and are not run in CI. Future work: port the flows to Playwright
with a mocked clock.

**Alternatives considered.** No tests (rejected: pricing has too many interacting rules);
Jest + Testing Library (needs jsdom and more setup; pure logic is simpler in Node);
Playwright in CI immediately (valuable, but adds browser install time and maintenance for
the initial release).

---

## ADR-012 — Order-review page as a deliberate single step; no pre-filled fake data

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The legacy order screen seeded sample customer details or cart lines and
referenced an email field that did not exist (`c.email`). That produces confusing or
misleading messages.

**Decision.** `/order` starts empty unless the visitor has added items; all form fields
start blank with the first delivery zone selected. Name and instructions are optional;
delivery location is required for delivery and hidden for pickup. A message preview shows
exactly what will be sent. Sending opens WhatsApp and swaps the page to a sent state with
a “WhatsApp didn't open?” fallback, a review invitation and “Clear order & go home”.

**Consequences.** Visitors understand what they are sending before WhatsApp opens. There is
no “undo” for the sent state except clearing the order; the selection still exists until
cleared. No data leaves the page until the visitor opens WhatsApp.

**Alternatives considered.** Sending directly from a button without preview (rejected:
less trust and harder to verify totals); storing details for next time (privacy and stale
data risk).

---

## ADR-013 — Online-only positioning: the pickup point is never presented as a store

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** The delivery flyer lists Moki's Garage, Buea with pickup hours. The business
explicitly has no physical shop. Presenting Moki's Garage as a store would mislead
customers.

**Decision.** Everywhere the pickup location appears it is accompanied by “Pickup point
only — we do not have a walk-in store” or equivalent: pickup option on `/order`, the
WhatsApp message, `#delivery` section and FAQ answer “Do you have a physical store?”. The
homepage hero, about page and JSON-LD describe S & N as an online boutique based in Buea.
The pickup is distinct from delivery zones in config (handled explicitly as `pickup`).

**Consequences.** Consistent, honest messaging; customers know they must order first and
arrange collection Tue–Fri 9:00–4:00 PM. Wording is enforced by copy and tests (browser QA
asserts “Pickup point only” and the FAQ answer).

**Alternatives considered.** Listing Moki's Garage as an address in structured data
(rejected: implies a store); omitting pickup entirely (rejected: it is a real service the
business offers).

---

## ADR-014 — Curated collections and editorial metadata are provisional browsing aids

**Date:** 2026-12-17 · **Status:** Accepted (pending business confirmation)

**Context.** The price list gives fragrance names and audiences, not fragrance families,
notes or mood categories. A catalogue of 26 scents is easier to browse with mood/occasion
collections, featured picks and an ordering.

**Decision.** Tag products with collections (`everyday`, `special-occasions`, `gifts`,
`fresh-clean`, `sweet-sensual`, `bold-intense`), assign a `popularity` rank, mark four
featured products, give each product an oil tint for its illustrated fallback, and keep
all nine collections visible and non-empty. Empty `family`, `description` and `notes`
fields fall back to neutral copy (“100% undiluted perfume oil, bottled in Cameroon.”) and
are not fabricated. These choices are documented as editorial and provisional, centralised
in `catalog.ts`/`collections.ts`, and listed in [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md)
for the business to confirm or replace with real sales data.

**Consequences.** The storefront is navigable and looks complete without inventing product
claims. Collection membership may not match the business's own view; changing it is a
one-line edit per product.

**Alternatives considered.** Showing no collections until the business defines them
(rejected: poorer shopping experience and the design calls for them); waiting for full
product marketing copy (blocked launch).

---

## ADR-015 — Performance and privacy by omission: no analytics, no cookies, no third-party embeds

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** A small local business needs a fast, trustworthy site. Third-party scripts
slow pages, require consent banners and leak visitor data.

**Decision.** No analytics, pixels, cookie banners, chat widgets, map embeds or external
fonts. Location is textual (no embedded Google Map). The only external URLs are ordinary
links opened on user action. The only client persistence is the `sn-order-v1`
localStorage entry.

**Consequences.** Fast pages, clean privacy posture (no cookie notice required for
strictly functional local storage in this context; see [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md)).
The business gets no built-in traffic statistics; it can rely on Google Business Profile
insights, TikTok or a privacy-friendly analytics tool later if desired.

**Alternatives considered.** Google Analytics (data minimisation concern, extra weight);
Plausible/Umami self-hosted (no infrastructure currently); embedded map (third-party
cookies and weight; textual location + WhatsApp is clearer for an online-only business).

---

## ADR-016 — Recreate the FAQ, payment and delivery content from flyers as config data

**Date:** 2026-12-17 · **Status:** Accepted

**Context.** Business facts were spread across flyers, labels and the legacy site config
(which included a placeholder email). The business has no public email address.

**Decision.** Transcribe flyer and label facts into `siteConfig`: phones, WhatsApp, review
URL, socials, delivery zones/terms, pickup, payment methods (including MTN merchant code),
product facts/cautions, catalogue notice, testimonials (empty at the time; populated from supplied Google reviews by ADR-022) and a flyer-based FAQ that
answers real ordering questions including “Do you have a physical store?” (later expanded
to 11 items by ADR-018). Remove the
placeholder email entirely. The transcription sources are recorded in
[CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).

**Consequences.** One authoritative copy source for contact, delivery, payment and FAQ,
displayed on Contact, footer, product pages, order page and WhatsApp messages. Facebook
uses a search URL until the real page URL is supplied; the TikTok handle was normalised
to `@sn_fragrance_world` because `&` is invalid in URLs.

**Alternatives considered.** Keeping a placeholder email with “to be confirmed”
(rejected: looks unfinished and unused); deleting social links until confirmed (kept with
clear fallback and documented).

---

## ADR-017 — Cloudflare Workers Static Assets (Workers Builds) as primary host

**Date:** 2026-12-19 · **Status:** Accepted

**Context.** Customers on Cameroonian mobile networks reported that
`bebsyanski.github.io` does not open on mobile data while it opens on Starlink Wi-Fi.
GitHub Pages serves from Fastly; Cloudflare has a Douala PoP with local peering. The
Cloudflare dashboard's current Git-connected flow for new sites is Workers Builds
(`npx wrangler deploy`), which deploys static files as Workers Static Assets.

**Decision.** Keep the GitHub Pages workflow as a fallback, and add Cloudflare Workers
Static Assets as the primary host. `wrangler.toml` sets `[assets] directory = "./dist"`
and `not_found_handling = "single-page-application"`; `scripts/postbuild.mjs` detects
`WORKERS_CI=1` and emits `_headers` (no `_redirects`/`404.html`). Cloudflare Pages
(`CF_PAGES=1`, `_redirects`) remains supported by the same build script. `SITE_URL` is
set as a Cloudflare build variable to the Worker URL or custom domain, with `BASE_PATH=/`.
`wrangler` is pinned in `devDependencies`.

**Consequences.** Deep links return HTTP 200 from Cloudflare's edge and mobile routing
should be reliable without customers changing settings; GitHub Pages stays available as
a fallback. `SITE_URL` must be kept in sync with the actual Worker/custom-domain URL
because Workers Builds does not inject it. A custom domain on Cloudflare is the next
step if `workers.dev` itself is blocked by a carrier.

**Alternatives considered.** Cloudflare Pages Git integration (classic; still supported
via `CF_PAGES=1`); custom domain directly on GitHub Pages (DNS alone does not fix
carrier routing); changing customer DNS/settings (rejected: requires user action).

---

## ADR-018 — Add a wholesale and reseller starter-kit page using the flyer as authority

**Date:** 2026-12-28 · **Status:** Accepted

**Context.** The business supplied three new wholesale assets: a “Wholesaler Price list
Perfume Oil” flyer, an “Oil Perfume Starter Kit” flyer (Bronze 50,000, Silver 75,000 and
Gold 100,000 FCFA packages, with Mobile Money details), and a handwritten Starter Kit plan
with buying/suggested selling prices per bottle and older package profit working. The
December 2026 flyer's Silver/Gold bottle counts and package prices differ from the June
2026 handwritten plan, and the flyer's wholesale payment accounts and extra phone number
differ from the retail contact/payment details already on the site.

**Decision.** Add a dedicated `/wholesale` page (plus a Home teaser, header/footer/FAQ
links and sitemap entry) backed by a new pure data module `src/data/wholesale.ts`.
Treat the newer flyer as authoritative for current pack contents and package prices;
use the handwritten plan only for suggested resale prices per bottle size; compute
suggested resale values and projected margins from flyer contents × suggested unit prices
(Bronze 86,000/36,000; Silver 138,000/63,000; Gold 182,000/82,000 FCFA) and label them as
estimates before delivery/other costs with a “confirm on WhatsApp” caveat. Show the flyer
payment accounts only in the wholesale section and link retail buyers to `/contact#payment`;
add `694 695 314` to the phone list without changing the `237652279222` WhatsApp line.
Convert the two flyer images to WebP and keep the PDF archived only. All wholesale CTAs
open WhatsApp with pre-filled messages; wholesale packages are not added to the cart.
Document the discrepancy and confirmation items in
[CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §1.1 and §5.

**Consequences.** Wholesale and reseller visitors get accurate, scannable pricing and
package details without mixing wholesale payment accounts with retail ones. The resale
margins stay internally consistent with the current flyer even though older handwritten
totals differ; the business can correct either the data or the copy after confirming final
quantities. `/sizes-prices` and `/offers` link to the new page for bulk/reseller visitors.
Adding the third phone number updates Contact, footer, order-review copy and JSON-LD. The
sitemap grows from 39 to 40 URLs and Vitest to 33 tests.

**Alternatives considered.** Showing the handwritten plan's Silver/Gold totals (rejected:
they do not match the flyer contents and would misstate margins); keeping the resale plan
off the site (rejected: it is the supplied selling plan the reseller needs); blending
wholesale payment numbers into the retail payment section (rejected: confuses two sets of
accounts); adding wholesale packages to the cart (rejected: no backend/price rules and
wholesale orders need confirmation on WhatsApp).

---

## ADR-019 — Canonical custom domain and Worker edge redirects

**Date:** 2026-12-30 · **Status:** Accepted

**Context.** The site is live on the custom domain `https://snfragranceworld.com/` with a
Worker custom domain and Cloudflare DNS, but HTTP on the apex still returned 200 and the
legacy `s-n-fragrance-world.bebongnchu-yannick.workers.dev` hostname still served a
duplicate copy over both HTTP and HTTPS. Search engines were given a single canonical URL
in the HTML/sitemap, but duplicate hosts and a non-HTTPS reachable origin weaken that
signal, and `wrangler.toml` only configured static assets with no request-time code
where repository changes could enforce redirects.

**Decision.** Keep `https://snfragranceworld.com/` as the canonical origin. Add
`src/lib/canonical.ts` with `canonicalRedirectUrl()`, unit-tested, and a Cloudflare Worker
entrypoint `worker/index.ts` wired through `wrangler.toml` (`main = "worker/index.ts"`,
`[assets] binding = "ASSETS"`, `run_worker_first = true`). Every request on the apex
over HTTP, on `www.snfragranceworld.com`, or on the legacy `workers.dev` hostname gets a
301 to the same path and query on `https://snfragranceworld.com/`; all other hosts
(localhost, previews, GitHub Pages) pass through unchanged. Canonical HTTPS requests are
served through `env.ASSETS.fetch(request)` so `_headers`, immutable caching and SPA
fallback behave as before. Build-time `SITE_URL` stays
`https://snfragranceworld.com/` and route-aware SEO strips query/hash from canonicals;
the sitemap lists only the 35 canonical URLs (filtered shop queries excluded).

**Consequences.** One crawlable origin with permanent redirects, no dashboard-only
configuration to forget, and local/preview environments unaffected. `wrangler.toml` now
requires `env.ASSETS`; a broken Worker entrypoint would affect all requests, so the
config is validated with `wrangler deploy --dry-run` and local `wrangler dev` checks.
Live verification on 30 Dec 2026 confirmed HTTP apex, legacy `workers.dev` and `www`
all preserve path/query (e.g. `/custom-blends?x=1`). Cloudflare dashboard “Always Use
HTTPS” / bulk redirect rules may remain enabled as a second layer, but are no longer
required.

**Alternatives considered.** Dashboard-only Always Use HTTPS plus separate redirect rules
(rejected: not versioned in the repo and not reproducible); serving from `www` instead
(rejected: apex is shorter and already canonical in `siteConfig`, JSON-LD and sitemap);
canonicalizing only via `<link rel="canonical">` (rejected: leaves duplicate hosts
returning 200).

---

## ADR-020 — Founder/team section from supplied writeups and locally retouched portraits

**Date:** 2026-12-30 · **Status:** Accepted

**Context.** The business supplied founder and partner writeups and portraits
(`assets/management/`). One portrait is a mirror selfie showing the partner with another
person and a phone; AI image generation was unavailable. The site previously had no
founder names, portraits or milestones, and external claims must not be invented.

**Decision.** Add typed founder profiles in `src/data/founders.ts` transcribed from the
supplied markdown with light typographic normalisation only, a `#team` section on
`/about` with alternating portrait/bio layout and founder stats, and a compact Home
teaser linking to `/about#team`. Deploy 4:5 WebP portraits cropped from the originals
(founder 900×1125, partner 800×1000); the partner portrait is locally retouched with
Pillow/NumPy (tight crop to the partner alone, upscale, warm monochrome grade, contrast,
sharpening, vignette) and no generative AI is used. Use the partner display name from
the supplied portrait filename (consistent with the Orange Money account name) and role
`Business & Finance Partner`. Add `Founder`/`foundingDate`/`member` data to JSON-LD and
document provenance and pending confirmations in
[CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §1.2 and §5.

**Consequences.** Visitors see a credible, accurate team story with real portraits and
no fabricated facts. Founder writeup claims are presented as supplied and should be
confirmed for currency; the partner name/role should be confirmed by the business. The
portraits add ≈ 120 KB total; the founder image also serves as the JSON-LD founder image.

**Alternatives considered.** AI-generated editorial portraits (rejected: image generation
was unavailable and synthetic portraits misrepresent real people); leaving the partner
photo uncropped (rejected: shows another person and a phone, less professional);
publishing only first names (rejected: supplied material gives full names).

---

## ADR-021 — Visitor discount configuration, `/custom-blends` request page, sticky WhatsApp and restrained micro-interactions

**Date:** 2026-12-30 · **Status:** Accepted (offer terms pending business confirmation)

**Context.** The storefront needed a persistent WhatsApp action, a more polished tactile
feel inspired by contemporary fragrance storefronts (reference: `oraperfumery.com`), a
configurable visitor-discount mechanism, and a guided way for customers to request custom
blends in 30 ml or 50 ml without inventing prices or adding a backend. Custom blends were
already documented as on-request; visitor discount terms were not supplied by the business.

**Decision.**

- **Sticky WhatsApp:** add a global `WhatsAppFab` in `PageShell` (`z-30`, `aria-label`,
  safe-area offset) that hides while `CartDrawer` is open and is raised on mobile when the
  order bar or order-review bar is present so it never overlaps them.
- **Micro-interactions:** add CSS-only/framer-motion accents — hover sheen on buttons and
  product media, periodic logo shine and promo-bar sheen, animated nav underline, cart
  badge beat, FAQ title hover, field focus ring, WhatsApp pulse — gated to hover-capable
  pointers where relevant and disabled/hidden under `prefers-reduced-motion: reduce`.
  Inspiration was taken from the reference site's motion language only; no assets or code
  were copied.
- **Visitor discount:** centralise campaigns in `src/data/discounts.ts` with
  date-inclusive status, code validation and optional min/cap in `src/lib/discounts.ts`,
  and persisted claim/dismissal (`sn-offer-code-v1`, `sn-offer-dismissed-v1`) in
  `src/lib/offerStore.ts`. Apply the discount only to the retail perfume-oil subtotal
  after multi-buy savings via `applyVisitorDiscount()` composed after `cartTotals()`
  (leaving `cartTotals()` unchanged), and include it in the drawer, mobile bar, order
  summary and WhatsApp message. The shipped `SNWEB5` campaign (5%, 1 Dec 2026 – 28 Feb
  2027) is explicitly a **proposed configurable campaign pending business confirmation**,
  not a supplied fact.
- **Custom blends:** add `/custom-blends` with a guided form (scent families, loved
  fragrances/notes, occasion, intensity, required 30/50 ml size, optional notes/name),
  inline validation, a live WhatsApp preview, copy control and `wa.me` hand-off. A pure
  `buildCustomBlendMessage()` in `src/lib/customBlend.ts` composes the message without
  prices; the page states that blend, price and availability are confirmed on WhatsApp
  and payment follows confirmation. Link it from header/footer, Home teaser, About, Shop,
  Sizes, Contact FAQ and sitemap.

**Consequences.** The site gains conversion and polish while staying static, backend-free
and accessible. Offer logic is editable in one data file and disappears automatically at
expiry; because pricing and eligibility run client-side, the business still confirms every
order on WhatsApp. The discount percentage/dates/terms must be confirmed by the business
before broad promotion; custom blend pricing remains intentionally unquoted. SEO surface
increases from 34 to 35 URLs with `/custom-blends`.

**Alternatives considered.** Hard-coding a discount banner only (rejected: no consistent
order summary/message support); applying the discount inside `cartTotals()` (rejected:
changes core pricing semantics and existing exact-shape tests); a backend/API for offer
codes or blend requests (rejected: violates the static, no-backend constraint); pop-up
modals/countdown timers (rejected: against the quiet-luxury design principles); inventing
custom-blend prices (rejected: business has not supplied them).

---

## ADR-022 — Real Google reviews on Home; review screenshots/videos and founder clip held in source archive

**Date:** 2026-12-30 · **Status:** Accepted

**Context.** Google Maps shows the listing at 4.9 stars, but logged-out browsers get a
limited view and the Google Search fallback was blocked by a bot check. The business
supplied 15 Google review screenshots, a 95-second vertical screen recording of the
reviews (590×1280, no audio, 12 MB) and a 10-second founder clip (720×1248, with audio)
under `assets/reviews/` and `assets/video with founder.mp4`, and confirmed permission to
use the reviews on the site. The screenshots include 4.9 ★ (26 reviews) and more reviews
than before.

**Decision.**

- Transcribe nine permissioned reviews verbatim (names, wording, emoji and ratings,
  including two 4-star reviews) into typed `siteConfig.testimonials` entries
  (`quote`, `name`, `rating`, `source: 'Google'`), rendered on Home as a 3-column
  editorial grid of star-rated quote cards. Add a `googleReviews` summary
  (4.9, 26 reviews, captured 2026-12-30, public Google Maps listing via CID) linked from
  Home, while keeping the “Leave a Google review” and WhatsApp feedback CTAs.
- Do not embed the raw screenshots or the review screen recording: they show the phone
  status bar, Google's dark review management UI and owner “Reply / Edit / Delete”
  controls, and the 12 MB vertical video would be heavy and off-style. The clean text
  cards are searchable, accessible and consistent with the design system.
- Do not use the founder clip yet. It is a styled 10-second event clip of a woman with
  other identifiable attendees, no S&N context or caption, and cannot be verified from
  the file alone that it is the founder and cleared for publication. Hold it in the source
  archive; if the business confirms it is the founder and approves the footage, it can be
  added later as a muted/click-to-play clip on `/about#team` with a factual caption, or
  replaced with a short spoken introduction.
- Keep all supplied media under `assets/` (never `public/`), so nothing ships to `dist/`.

**Consequences.** Home shows authentic social proof and a current rating summary without
third-party embeds or runtime requests. The rating/count can become stale; update
`googleReviews` (rating, count, `capturedOn`, listing URL) and add/remove reviews when
new material is supplied. The source archive grows by the supplied files; deploy size is
unchanged. Reviews are transcribed from screenshots, so a future typo fix in a source
review would require updating the quote rather than silently editing it here.

**Alternatives considered.** Cropping screenshots into a collage (rejected: still shows
Google UI and clashes with quiet-luxury editorial cards); embedding the review video
(rejected: owner controls/status bar, weight and vertical format); adding
`AggregateRating` JSON-LD (rejected: self-serving review markup and staleness risk);
inventing or paraphrasing quotes (rejected: must remain verbatim and permissioned).

---

## Summary table

| ADR | Decision | Status |
| --- | --- | --- |
| 001 | Rebuild Magic Patterns export as one React SPA | Accepted |
| 002 | Static site + WhatsApp order handoff, no backend | Accepted |
| 003 | Typed data modules as content layer | Accepted |
| 004 | Import-free `catalog.ts` for build-time sitemap | Accepted |
| 005 | Live-date pricing and inclusive-dated promotions | Accepted |
| 006 | Per-size DP for multi-buy cart totals | Accepted |
| 007 | Module store + sanitised localStorage persistence | Accepted |
| 008 | GitHub Pages + Actions, base path, 404 SPA fallback | Accepted |
| 009 | Code-recreated logo, curated real photos as WebP, illustrated fallback | Accepted |
| 010 | Self-hosted fonts, Tailwind v4 tokens, restrained motion | Accepted |
| 011 | Vitest logic tests + CDP browser QA | Accepted |
| 012 | Explicit, non-seeded order review + preview + sent state | Accepted |
| 013 | Online-only positioning; pickup point never a store | Accepted |
| 014 | Provisional curated collections and editorial metadata | Accepted (pending confirmation) |
| 015 | No analytics/cookies/third-party embeds | Accepted |
| 016 | Flyer facts transcribed into `siteConfig`; no placeholder email | Accepted |
| 017 | Cloudflare Workers Static Assets as primary host; GitHub Pages fallback | Accepted |
| 018 | Wholesale/starter-kit page; flyer authoritative, computed resale margins, separate wholesale payments | Accepted (final pack figures pending business confirmation) |
| 019 | Canonical `https://snfragranceworld.com/` origin with Worker 301 redirects | Accepted |
| 020 | Founder/team section from supplied writeups and locally retouched portraits | Accepted (partner name/role and milestones pending confirmation) |
| 021 | Visitor discount config, `/custom-blends` request page, sticky WhatsApp and restrained micro-interactions | Accepted (SNWEB5 campaign terms pending business confirmation) |
| 022 | Real Google reviews on Home; screenshots/review video and founder clip held in source archive | Accepted (founder clip pending verification/approval) |
