# Architecture

This document describes how the S & N Fragrance World website is structured and why.
Requirements are in [SRS.md](SRS.md); the reasoning behind individual choices is recorded
as ADRs in [DECISIONS.md](DECISIONS.md).

## 1. System context

The system is a **static single-page application** with **no backend**. It is compiled at
build time and hosted on Cloudflare Workers with Static Assets (recommended; Workers
Builds) or GitHub Pages (fallback). The only runtime interaction with a third party is a
user-initiated navigation to WhatsApp.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Build time (Cloudflare Workers Builds or GitHub Actions, Node 22)            │
│                                                                              │
│  src/data/*.ts ──┐                                                           │
│  src/**/*.tsx ───┼─► tsc --noEmit ─► vite build ─► dist/ (hashed JS/CSS,     │
│  public/** ──────┘                                  images, fonts, icons)    │
│                                        │                                     │
│                                        ▼                                     │
│                              scripts/postbuild.mjs                           │
│                    • replace __SITE_URL__ in index.html                      │
│                    • Cloudflare Workers: _headers (SPA via wrangler.toml)   │
│                      Cloudflare Pages:   _redirects + _headers               │
│                      GitHub Pages:       404.html SPA fallback                │
│                    • import src/data/catalog.ts → sitemap.xml                │
│                    • write robots.txt                                        │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
        Cloudflare Workers (HTTPS, static) / GitHub Pages fallback
                                       │
                    ┌──────────────────┴──────────────────┐
                    ▼                                     ▼
            Visitor's browser                     GitHub review page link
            ┌─────────────────────────────┐       (external)
            │ React SPA                   │
            │  • reads bundled data       │
            │  • localStorage sn-order-v1 │
            │  • wa.me/237652279222 ──────┼──────► WhatsApp (external)
            │  • tel:, TikTok, Google     │
            └─────────────────────────────┘
```

### Trust and data boundaries

- **Business data** is authored in `src/data/` and bundled at build time. There is no
  runtime API or CMS.
- **Visitor data** consists only of the order selection (localStorage), form fields on
  `/order` and `/contact` (React state, never sent to a server), and URL parameters.
  The only outbound transfer is the message text the visitor themselves sends through
  WhatsApp.
- **No secrets** exist in the repository or the bundle.

## 2. Architectural principles

1. **Content is data, not markup.** Prices, products, promotions, contact details,
   delivery, payment and FAQ copy live in typed data modules. Components read from them.
2. **Pure logic is testable in Node.** Pricing, promotions and message building are pure
   functions with an injectable “today” date, covered by Vitest.
3. **Static first.** No server runtime; anything dynamic is computed in the browser or
   generated at build time.
4. **Progressive enhancement where cheap.** `<noscript>` fallback, semantic HTML, native
   links for WhatsApp/phone/review, CSS-driven reduced motion.
5. **Base-path agnostic.** The same source builds for `/` or a project sub-path; nothing
   assumes the site lives at the domain root.
6. **Truthful copy.** No fabricated testimonials, history, contact details or stock
   claims; pending content is isolated and documented.

## 3. Technology stack

| Layer | Choice | Notes |
| --- | --- | --- |
| UI library | React 18.3.1 | Established ecosystem; hooks + `useSyncExternalStore`. |
| Language | TypeScript 5.9 (strict) | `noUnusedLocals`, `noUnusedParameters`, bundler module resolution. |
| Router | React Router 7 (`react-router-dom`) declarative mode | `BrowserRouter` with `basename` derived from `import.meta.env.BASE_URL`. |
| Bundler | Vite 8 (`@vitejs/plugin-react`) | ES2020 target, no source maps in production. |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` | Tokens declared with `@theme` in `src/styles/index.css`. |
| Motion | framer-motion 11 | Entrance reveals, drawer/menu/sheet transitions, badge pop. |
| Icons | lucide-react | Tree-shaken SVG icons. |
| Fonts | `@fontsource/cormorant-garamond`, `@fontsource/jost` (latin subsets) | Bundled WOFF2, no Google Fonts requests. |
| Unit tests | Vitest 5 (node environment) | Pricing, discounts, custom-blend messages, WhatsApp, wholesale/starter-kit, founder/testimonial data, navigation grouping, route canonical and edge-redirect tests (63 tests). |
| Quality | ESLint 9 (flat config), typescript-eslint, react-hooks, react-refresh; Prettier 3 | Zero warnings policy. |
| Hosting | Cloudflare Workers Static Assets (recommended); GitHub Pages (fallback) | Static files from `dist/`. Workers Builds deploys via `wrangler deploy` with `_headers`, `wrangler.toml` SPA fallback and `worker/index.ts` canonical-host redirects; served from a Douala PoP at `https://snfragranceworld.com/`. GitHub Pages uses Actions + `404.html`. |

## 4. Repository layout

```
.
├── .github/workflows/
│   ├── ci.yml                    # PR/push quality gate
│   └── deploy.yml                # Build + deploy to GitHub Pages on main
├── assets/source-images/         # 87 business source files: photos/flyers + wholesale assets (archive; not deployed)
├── assets/management/            # 2 supplied founder/partner portraits + bios (archive; not deployed)
├── assets/reviews/               # 15 supplied Google review screenshots + review screen recording (archive; not deployed)
├── assets/video with founder.mp4 # supplied founder clip (archive; not deployed; pending verification)
├── docs/                         # This documentation set + reference screenshots
├── public/                       # Copied verbatim to dist/ by Vite
│   ├── images/                   # 40 optimised WebP images (hero, products, collections, gallery, founders, wholesale flyers…)
│   ├── icons/                    # PWA icons 192/512
│   ├── favicon.*, apple-touch-icon.png
│   ├── og-image.jpg              # 1200×630 social preview
│   └── site.webmanifest
├── scripts/postbuild.mjs         # SPA fallback, sitemap, robots, URL replacement
├── worker/index.ts               # Cloudflare Worker entrypoint: 301 HTTP/www/legacy hosts → apex, else ASSETS
├── src/
│   ├── main.tsx                  # Font imports, CSS, React root
│   ├── App.tsx                   # Router, routes, ScrollManager
│   ├── styles/index.css          # Tailwind import, theme tokens, base styles, utilities
│   ├── data/
│   │   ├── catalog.ts            # PRODUCTS, SIZES, MULTI_BUY, AUDIENCES, helpers (pure, no imports)
│   │   ├── collections.ts        # COLLECTIONS + collectionHref()
│   │   ├── promotions.ts         # PROMOTIONS (dated, optional cart rules)
│   │   ├── config.ts             # siteConfig: business facts, delivery, pickup, payment, FAQ, googleReviews, testimonials
│   │   ├── wholesale.ts          # wholesale price list, starter kits, suggested resale plan (pure data)
│   │   ├── founders.ts           # founder/partner profiles, portraits, roles, stats (from supplied writeups)
│   │   ├── discounts.ts          # VISITOR_DISCOUNTS campaigns (proposed SNWEB5) and terms
│   │   ├── founders.test.ts      # 3 profile/copy/portrait existence tests
│   │   ├── testimonials.test.ts  # 3 real review/summary consistency tests
│   │   └── images.ts             # IMAGES manifest, asset() base-path resolver, productImage()
│   ├── lib/
│   │   ├── pricing.ts            # today(), priceFor(), promoStatus(), cartTotals(), fcfa(), dates
│   │   ├── discounts.ts          # date/code validation, discount amount and application
│   │   ├── offerStore.ts         # persisted offer code/dismissal external store + useOffer()
│   │   ├── customBlend.ts        # request options and WhatsApp message builder
│   │   ├── cart.ts               # localStorage-backed external store + useCart()
│   │   ├── whatsapp.ts           # buildOrderMessage(), whatsappLink(), quickMessage()
│   │   ├── seo.ts                # usePageMeta() route title/description/canonical/OG; seo.test.ts
│   │   ├── canonical.ts          # canonical origin + legacy-host redirect rules; canonical.test.ts
│   │   ├── navigation.ts         # NAV_ITEMS, desktop PRIMARY/MORE groups and shop link builders
│   │   ├── buttonStyles.ts       # buttonClass() variants/sizes
│   │   ├── pricing.test.ts       # 21 unit tests
│   │   ├── discounts.test.ts     # 8 unit tests
│   │   ├── customBlend.test.ts   # 4 unit tests
│   │   ├── whatsapp.test.ts      # 9 unit tests
│   │   ├── wholesale.test.ts     # 5 unit tests
│   │   ├── seo.test.ts           # 3 route canonical/meta tests
│   │   └── canonical.test.ts     # 5 Worker redirect rule tests
│   ├── components/               # Shared UI (layout, cards, buttons, dialog-like overlays)
│   └── pages/
│       ├── Home.tsx + home/*.tsx # Home sections (incl. FoundersTeaser.tsx, WholesaleTeaser.tsx)
│       ├── Shop.tsx, ProductDetail.tsx, Collections.tsx, SizesPrices.tsx,
│       ├── SpecialOffers.tsx, CustomBlends.tsx, Wholesale.tsx, AboutUs.tsx (#team), ContactDelivery.tsx, OrderReview.tsx, NotFound.tsx
├── index.html                    # HTML shell, SEO meta, JSON-LD, SPA restore script, noscript
├── vite.config.ts                # base from BASE_PATH, react + tailwind plugins, vitest config
├── eslint.config.js, .prettierrc.json, tsconfig.json, package.json
└── README.md
```

## 5. Modules and responsibilities

### 5.1 Data layer (`src/data/`)

| Module | Responsibility | Key exports |
| --- | --- | --- |
| `catalog.ts` | Single source of truth for products, sizes, prices, standing multi-buy rules, audiences. **No imports** so Node can import it in `scripts/postbuild.mjs`. | `PRODUCTS`, `SIZES`, `MULTI_BUY`, `AUDIENCES`, `getProduct`, `audienceLabel`, `audienceTitle`, `describe`, `relatedTo`, `productsInCollection` |
| `collections.ts` | Merchandising collections and their mapping to shop URLs. | `COLLECTIONS`, `getCollection`, `collectionHref` |
| `promotions.ts` | Dated promotional campaigns, deals, optional cart rule, terms. | `PROMOTIONS` |
| `discounts.ts` | Configurable website visitor discount campaign(s): code, percent, inclusive dates, optional minimum/cap, terms, featured flag. `SNWEB5` is a proposed campaign pending confirmation. | `VISITOR_DISCOUNTS`, `VisitorDiscount` |
| `config.ts` | Business identity, contacts, social links, review URL, Google review summary (`rating`, `count`, `capturedOn`, `listingUrl`), delivery zones/terms, pickup point, payment methods, product facts/cautions, catalogue notice, nine verbatim permissioned Google reviews, FAQ. | `siteConfig` |
| `wholesale.ts` | Wholesale price list, oil-without-bottles note, reseller unit buying/suggested selling prices, starter-kit packages and resale/margin helpers, wholesale Mobile Money details (pure, no imports). | `WHOLESALE_PRICE_LIST`, `RESELLER_UNIT_PRICES`, `STARTER_KITS`, `WHOLESALE_PAYMENT`, `starterKitResaleValue`, `starterKitProjectedMargin` |
| `founders.ts` | Founder/partner profiles, roles, supplied bios, leader milestones, portrait paths/dimensions/alt text. | `FOUNDERS`, `Founder` |
| `images.ts` | Resolves public asset paths against `BASE_URL`; keeps product photo and founder portrait mapping separate from catalogue. | `IMAGES`, `asset`, `productImage` |

Why `catalog.ts` has no imports: the sitemap generator needs product ids and collection
tags at build time, and keeping the file free of imports lets Node 22 execute it directly
via type stripping without a separate build step. Image paths would pull in
`import.meta.env`, which is why they live in `images.ts`.

### 5.2 Libraries (`src/lib/`)

| Module | Responsibility |
| --- | --- |
| `pricing.ts` | Clock (`today`), money formatting (`fcfa`), dated prices (`priceFor`, `upcomingPrice`, `lowestPrice`), promotions (`promoStatus`, `livePromotions`, `featuredPromotion`, `daysLeft`, `formatDate`, `formatRange`), cart totals (`cartTotals` with per-size DP, `multiBuySaving`). |
| `discounts.ts` | Visitor-offer status, code normalisation/lookup, validation reasons, percentage amount (rounding, min/cap) and `applyVisitorDiscount()` composed over the `cartTotals` subtotal. |
| `offerStore.ts` | Persisted external store (`useSyncExternalStore`) for the claimed visitor code and dismissed banner campaign, URL `?offer=` claiming, and `useOffer()`. |
| `customBlend.ts` | Scent-family, occasion, intensity and 30/50 ml size options plus `buildCustomBlendMessage()` (no prices invented). |
| `cart.ts` | Minimal external store for the order selection with `localStorage` persistence, schema validation (`sanitise`), quantity clamping (1–99), drawer open state, and `useCart()` via `useSyncExternalStore`. |
| `whatsapp.ts` | Builds the order message text (`buildOrderMessage`), optional visitor-offer discount lines, `wa.me` link (`whatsappLink`) and quick chat links (`quickMessage`). Reuses `cartTotals`/`priceFor`/`applyVisitorDiscount` so the message matches the UI. |
| `seo.ts` | `usePageMeta(title, description, { isHome })` updates `document.title`, meta description, canonical (`canonicalPageUrl`, query/hash stripped), OG/Twitter title/description/URL on route changes; exports homepage title and suffix. |
| `canonical.ts` | Canonical origin (`https://snfragranceworld.com`), legacy hosts and `canonicalRedirectUrl()` used by the Worker entrypoint and tests. |
| `navigation.ts` | Navigation items, desktop primary/More grouping (all links preserved for mobile/footer) and shop URL builders. |
| `buttonStyles.ts` | Shared button classes (`gold`, `ink`, `outline-light`, `outline-dark`, `whatsapp` variants × `sm`/`md`/`lg` sizes) usable on `<Link>`, `<a>`, `<button>`. |

### 5.3 Components (`src/components/`)

| Component | Role |
| --- | --- |
| `PageShell` | Wraps every page: skip link, `SiteHeader`, `VisitorOfferBar`, `<main id="main">`, `SiteFooter`, `CartDrawer`, `WhatsAppFab` (hidden with drawer open, raised above mobile bars), mobile order bar with discounted subtotal. |
| `WhatsAppFab` | Persistent fixed WhatsApp chat action with accessible label, pulse ring and safe-area offset; hidden while the cart drawer is open. |
| `VisitorOfferBar` | Slim dismissible bar under the header for the active featured visitor offer; apply/dismiss controls and `?offer=` claiming. |
| `SiteHeader` | Promo announcement bar with sheen, sticky header, spacious desktop nav with underline growth and an accessible “More” disclosure (Sizes & Prices, Wholesale, Contact), “Shop now”, order button with beacon badge, animated mobile menu dialog with scroll lock and Escape handling. |
| `SiteFooter` | Link columns, contact info, socials, review link, catalogue notice. |
| `CartDrawer` | Right-side order drawer (dialog) with line items, `QtyStepper`, savings summary, empty state, “Review order”. |
| `QtyStepper` | Accessible −/+ stepper with `aria-live` quantity. |
| `SizeSelector` | Radio-group size chooser used on product detail and product cards. |
| `ProductCard` | Product tile with image/illustration, audience badge, name, description, size chips, price, add-to-order. |
| `ProductThumb` | Renders `productImage(id)` or falls back to `BottleArt`. |
| `BottleArt` | Unbranded illustrative bottle using the product's tint and a size scale; used for products without photos. |
| `CollectionCard` | Collection tile with image, name, line and link. |
| `Reveal` | framer-motion `whileInView` fade/rise wrapper; CSS media query neutralises motion when reduced motion is requested. |
| `Buttons` | `Button`/`ButtonLink`-style wrapper and `WhatsAppLink` (icon + external link with `rel="noopener noreferrer"`). |
| `Logo` | Brand lockup recreated from the business flyers: serif “S&N” with a gold italic ampersand, line-art perfume bottle SVG mark, “FRAGRANCE WORLD” underneath and an optional “Creating Memories That Last” tagline; light/dark tones and three sizes. Exposed as a single labelled `role="img"`; subtle periodic sheen disabled under reduced motion. |

### 5.4 Pages (`src/pages/`)

| Page | File(s) | Notes |
| --- | --- | --- |
| Home | `Home.tsx`, `home/{Hero,Welcome,CollectionsRow,Featured,WhyUs,OffersBand,Story,CustomBlendsTeaser,FoundersTeaser,WholesaleTeaser,Testimonials,FinalCta}.tsx` | Each section is its own component; Home composes them and sets SEO. `CustomBlendsTeaser` links to `/custom-blends`; `FoundersTeaser` links to `/about#team`; `WholesaleTeaser` links to `/wholesale`; `Testimonials` renders the 4.9 / 26-review summary and nine star-rated Google reviews from `siteConfig`. |
| Shop | `Shop.tsx` | URL-driven audience/collection/search/sort; local size/budget filters; desktop sidebar and mobile filter sheet share one `FilterPanel`. |
| Product detail | `ProductDetail.tsx` | Resolves `:productId`, shows Not Found fallback, manages selected size/qty, STICKY mobile add bar, related products. |
| Collections | `Collections.tsx` | Grouped by kind from `COLLECTIONS`. |
| Sizes & prices | `SizesPrices.tsx` | Size cards, interactive table, multi-buy section. |
| Special offers | `SpecialOffers.tsx` | Lead active promo (inline flyer on mobile, right-half artwork on desktop), website visitor offer section (`#website-offer`) with copy/apply/terms, upcoming promos, standing offers, link to wholesale. |
| Custom blends | `CustomBlends.tsx` | Hero, three-step how-it-works, guided request form with inline validation, live WhatsApp message preview and copy, WhatsApp hand-off and cross-links. |
| Wholesale | `Wholesale.tsx` | Wholesale price list, flyer images, Bronze/Silver/Gold starter kits, suggested resale table, wholesale Mobile Money and delivery notes; all actions open WhatsApp with pre-filled messages. |
| About | `AboutUs.tsx` | Editorial sections array, wide photo, `#team` founder/partner profiles with bios and stats, CTA band. |
| Contact | `ContactDelivery.tsx` | Contact cards, `#delivery`, `#payment`, `#faq` accordion, WhatsApp inquiry form. |
| Order review | `OrderReview.tsx` | Empty state, editable lines, website-offer code input/apply/remove, delivery/pickup details, validation, preview with discount lines, send, sent state. |
| Not found | `NotFound.tsx` | Friendly 404 inside the shell. |

## 6. Routing and navigation

- `BrowserRouter` is mounted with `basename` derived from `import.meta.env.BASE_URL`
  (trailing slashes stripped; `/` stays `/`).
- Routes are declared centrally in `src/App.tsx`.
- `ScrollManager` listens to `pathname` and `hash`: a hash scrolls to the element after a
  short timeout (allowing the page to render); otherwise the window scrolls to top. It
  does not react to search-param changes, so filtering the shop does not jump the page.
- Unknown routes render `NotFound` inside the normal shell.
- On **Cloudflare Workers** (recommended host), `wrangler.toml` sets
  `[assets] not_found_handling = "single-page-application"` and `run_worker_first = true`
  with `main = "worker/index.ts"`. The Worker 301-redirects HTTP, `www` and the legacy
  `workers.dev` host to `https://snfragranceworld.com/` (preserving path/query), then
  delegates canonical requests to the `ASSETS` binding. Any path that does not match a
  static asset returns `index.html` with HTTP 200 at the original URL, and React Router
  renders the matching route (or `NotFound`) without URL rewriting. Cloudflare Pages
  alternatively uses `_redirects` (`/* /index.html 200`).
- On **GitHub Pages** (fallback), a deep link such as
  `/s-n-fragrance-world/fragrance/oud-dove` hits the host's 404 response, which returns
  `404.html`. Its inline script rewrites the URL to
  `/s-n-fragrance-world/?/fragrance/oud-dove`; the inline script in `index.html` sees the
  `?/` prefix before React Router initialises and restores the real URL with
  `history.replaceState`. Query strings are encoded (`&` ↔ `~and~`) so they survive the
  round trip. Verified in sub-path QA for static routes, query routes, product routes,
  anchors and the in-app 404.

## 7. State management

| State | Where it lives | Why |
| --- | --- | --- |
| Order selection (lines) | `cart.ts` module store, persisted to `localStorage` `sn-order-v1` | Shared by header badge, product cards, drawer, mobile bar, order page; survives navigation and reload; no prop drilling or context provider. |
| Drawer open/closed | `cart.ts` (`open` flag) | Any “Add to order” can open the drawer without routing. |
| Shop filters tied to navigation | URL search params (`useSearchParams`) | Shareable, reload-safe, and works with browser back/forward for audience, collection, q, sort. |
| Shop size/budget | Local component state | Session-only refinement; reset when audience/collection changes. |
| Product detail size/qty | Local component state | Ephemeral until added to selection. |
| Order review form | Local component state (`name`, `method`, `location`, `instructions`, `preview`, `sent`, `touched`) | Not persisted; submitted only via WhatsApp. |
| Contact inquiry | Local component state | Not persisted. |
| Open overlays (menu, filter sheet, drawer) | Local state / store; each locks body scroll and handles Escape | Accessibility and predictable closing. |

`useSyncExternalStore` is used so React 18 renders stay consistent with the module store
and updates are synchronous across all subscribers.

## 8. Pricing and order computation

`cartTotals(lines, on)` is the single source of truth for totals in the drawer, order page
and WhatsApp message:

1. Drop lines whose product no longer exists.
2. List total = Σ `priceFor(ml, on) × qty`.
3. Sum quantities per bottle size across all fragrances.
4. For each size, run a one-dimensional dynamic program over `n = 1..qty`:
   `best[n] = min(best[n−1] + unitPrice, best[n−rule.quantity] + rule.price)` over all
   standing multi-buy rules plus cart rules from promotions active on `on`.
5. Subtotal = Σ best cost per size; savings = list total − subtotal; applied labels
   summarised with counts.

Details, worked examples and editing rules are in
[CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md).

Wholesale price-list tiers and starter-kit packages are **not** added to the cart: they
are informational content with WhatsApp enquiry links. `src/data/wholesale.ts` holds the
transcribed tiers, package contents, suggested resale prices and pure calculation helpers
(`starterKitResaleValue`, `starterKitProjectedMargin`) tested by
`src/lib/wholesale.test.ts`; see [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) for the
source flyers and the flyer-vs-handwritten-plan discrepancy note.

## 9. Build and post-build pipeline

```
npm run build
  ├─ npm run typecheck          (tsc --noEmit)
  ├─ vite build                 (base = BASE_PATH ?? '/', outDir dist, target es2020)
  └─ node scripts/postbuild.mjs
        ├─ replaceAll('__SITE_URL__', SITE_URL) in dist/index.html
        ├─ Cloudflare Workers (WORKERS_CI=1): write dist/_headers only
        │  (SPA fallback + canonical redirects via worker/index.ts + wrangler.toml)
        ├─ Cloudflare Pages (CF_PAGES=1): write dist/_redirects + dist/_headers
        │  GitHub Pages (default): write dist/404.html (redirect script before <head>)
        ├─ write dist/robots.txt (points to sitemap)
        └─ import src/data/catalog.ts → write dist/sitemap.xml
```

- **Sitemap contents (35 URLs):** 9 canonical static routes (`/`, `/shop`, `/collections`,
  `/sizes-prices`, `/offers`, `/custom-blends`, `/wholesale`, `/about`, `/contact`) and 26 product pages
  (`/fragrance/<id>`). Filtered/search shop query URLs are excluded because they
  canonicalize to `/shop`. `lastmod` is the build date; `changefreq`/priority are sensible
  defaults.
- **Environment variables:**
  - `BASE_PATH` — defaults to `/` (used by Vite and postbuild).
  - `SITE_URL` — defaults to `https://bebsyanski.github.io/s-n-fragrance-world/` for
    GitHub Pages, `https://snfragranceworld.com/` for Workers Builds, or `CF_PAGES_URL`
    for Cloudflare Pages; normalised to have a protocol and trailing slash; a warning is
    emitted if its path does not start with `BASE_PATH`.
  - `WORKERS_CI=1` (injected by Cloudflare Workers Builds) — writes `_headers` only and
    relies on `wrangler.toml` for SPA routing.
  - `CF_PAGES=1` (injected by Cloudflare Pages) / `HOSTING=cloudflare-workers` or
    `HOSTING=cloudflare-pages` — explicit equivalents for local testing.
- **Path handling at runtime:** Vite rewrites asset URLs in `index.html` and JS/CSS for
  the configured base. Public images referenced from code go through `asset()` in
  `images.ts`. Router links are basename-relative.

## 10. Hosting and delivery

- **Recommended host:** Cloudflare Workers with Static Assets, connected to the same
  GitHub repository through **Workers Builds** (build command `npm run build`, deploy
  command `npx wrangler deploy`, `BASE_PATH=/`, `SITE_URL=https://snfragranceworld.com/`).
  `wrangler.toml` uploads `dist/` with `not_found_handling = "single-page-application"`
  and `worker/index.ts` handles canonical-host/HTTPS redirects. Live at
  `https://snfragranceworld.com/`; Cloudflare has a Douala PoP with local peering, which
  is more reliable than Fastly/GitHub Pages on some Cameroonian mobile networks. See
  [DEPLOYMENT.md](DEPLOYMENT.md) §0 and §5.1.
- **Alternative Cloudflare host:** Pages (`CF_PAGES=1`) with `_redirects`/`_headers` at
  `https://s-n-fragrance-world.pages.dev/`.
- **Fallback host:** GitHub Pages, project site for `BebsYanski/s-n-fragrance-world` →
  `https://bebsyanski.github.io/s-n-fragrance-world/`, source “GitHub Actions”.
- **Workflows:** `ci.yml` (typecheck, lint, format check, test, build on PRs and pushes
  to `main`) and `deploy.yml` (typecheck, lint, test, build with derived base/site URL,
  upload Pages artifact, deploy). Details in [DEPLOYMENT.md](DEPLOYMENT.md).
- **SPA routing and canonical host:** Workers runs `worker/index.ts` first, which
  301-redirects HTTP/`www`/legacy `workers.dev` requests to the canonical apex, then
  fetches from `ASSETS`; Workers Static Assets uses `wrangler.toml`
  (`[assets] not_found_handling = "single-page-application"`) and returns HTTP 200 with
  `index.html` for deep links. Pages uses `dist/_redirects` (`/* /index.html 200`).
  GitHub Pages ignores `_redirects` and uses `dist/404.html` with a redirect script
  because it has no server-side rewrites.
- **Caching:** Vite fingerprints JS/CSS in `assets/`; Cloudflare `_headers` sets
  `immutable` caching for `/assets/*` and one week for `/images/*` and `/icons/*`.
  GitHub Pages applies its own caching. HTML is served fresh on each deploy.

## 11. Performance profile

- One JS bundle (React, React Router, framer-motion, icons) and one CSS file; the
  catalogue data is small (26 products).
- The single HTML file carries SEO metadata and JSON-LD so crawlers and link previews see
  content without executing JavaScript.
- Images: 40 WebP files totalling ≈ 3.3 MB, with responsive display sizes; hero and
  above-the-fold imagery load eagerly, the rest use `loading="lazy" decoding="async"`.
  Product/collection photos are pre-resized (≈ 700–900 px wide; hero 1600 px).
- Fonts: latin-only WOFF2 weights (6 Cormorant Garamond, 4 Jost) imported in `main.tsx`;
  Vite bundles them into `assets/` so there are no runtime font requests.
- Animations are GPU-friendly opacity/transform transitions; reduced-motion users get
  effectively static pages.

## 12. Extensibility

- **New product:** add an entry to `PRODUCTS` in `catalog.ts`, optionally add a photo in
  `public/images/products/` and map it in `IMAGES.products`. Sitemap, shop, collections,
  related items and order handling update automatically.
- **New collection:** add to `COLLECTIONS`, tag products in `collections[]`; the sitemap
  picks up new curated collection ids automatically.
- **New promotion:** add to `PROMOTIONS` with dates; it appears/hides automatically and
  its cart rule (if any) is applied only while active.
- **New page:** create a component under `src/pages/`, add a `<Route>` in `App.tsx`, add
  a nav item in `navigation.ts` if needed, add it to `staticRoutes` in
  `scripts/postbuild.mjs` for the sitemap.
- **Wholesale/offer updates:** edit the tiers, packages and suggested resale prices in
  `src/data/wholesale.ts`; the `/wholesale` page, Home teaser and WhatsApp links update
  automatically. Update `wholesale.test.ts` expectations when quantities or prices change.
- **Headless CMS or backend later:** data modules already mimic API responses (typed
  objects). Replacing imports with fetched data would be localised to `src/data/` and
  loading states. An API would also allow real order persistence — see
  [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md).
- **Custom domain / root hosting:** set `BASE_PATH=/` and `SITE_URL=https://domain/`, add
  a `CNAME` file in `public/` (or configure Pages), and deploy. See
  [DEPLOYMENT.md](DEPLOYMENT.md).

## 13. Related documents

- [SRS.md](SRS.md) — requirements baseline.
- [DECISIONS.md](DECISIONS.md) — ADRs for all choices above.
- [CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md) — data editing and pricing rules.
- [DEPLOYMENT.md](DEPLOYMENT.md) — pipeline and hosting details.
- [TESTING_AND_QA.md](TESTING_AND_QA.md) — verification of this architecture in practice.
