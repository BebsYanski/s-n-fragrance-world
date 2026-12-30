# Audit of the Magic Patterns Export and Migration Record

This document records what was handed over, what was wrong with it, what was kept,
moved, rebuilt or discarded, and how the new codebase was verified. It is the historical
counterpart to [ARCHITECTURE.md](ARCHITECTURE.md) and the ADRs in
[DECISIONS.md](DECISIONS.md).

**Input material**

1. A Magic Patterns export (`README.legacy.md` + `*.screen` folders + `shared/` +
   `pages/` links), originally generated from the prototype
   <https://www.magicpatterns.com/os/uCqf28mkqcDoyBnYCWfN7T>.
2. An `Images/` folder containing **84** real business photographs, product label photos,
   price-list and promotion flyers, and screenshots of the business's social pages.
3. The Google review link supplied by the owner.

**Constraint carried into the rebuild:** S & N Fragrance World is an **online-only**
business. Moki's Garage, Buea is a **pickup point**, never a store.

---

## 1. Findings in the original export

| # | Area | Finding | Severity |
| --- | --- | --- | --- |
| 1 | Structure | Ten separate `*.screen` / `.design` entries (`Home`, `Shop`, `Product Detail`, `Collections`, `Sizes & Prices`, `Special Offers`, `About Us`, `Contact & Delivery`, `Order Review`, `Storefront`) each with its own entry point, duplicated page chrome and its own copy of shared components. There was no app shell, no router and no real page URLs. | High |
| 2 | Routing | A `Route` object was passed down by props from the `Storefront` canvas screen (`onNavigate`); there was no `react-router`, no URL parsing and no browser history. Links could not be bookmarked, shared, reloaded or indexed. | High |
| 3 | Order state | `OrderReview` **seeded a fake sample order** when previewed without cart lines (`useState`/effect: “Seed a sample order when this screen is previewed on its own”). | High |
| 4 | Contact bug | Contact page rendered `c.email` and `c.emailIsPlaceholder`, but the config's contact object had no such fields; the config had a placeholder top-level `email: 'hello@your-domain.cm'`. The contact card was broken and a non-existent address risked being published. | High |
| 5 | Pricing date | `siteConfig.previewDate: '2026-12-14'` overrode `today()` in `shared/lib/pricing.ts`. The live site would have been permanently frozen on 14 December 2026: expired promotions would keep showing and scheduled price changes would never take effect. | High |
| 6 | Shop filtering | Audience, collection, search and sort were local `useState` initialised once from props, with only `collection` re-synced by an effect. Changing filters did not update the URL, and navigating between shop variants could show stale filters. | Medium |
| 7 | Product detail | `const product = getProduct(productId) ?? getProduct(args.productId)!` — non-null assertion on a lookup that can fail; an unknown or stale product id throws and blanks the page instead of a Not Found state. | Medium |
| 8 | Data/image integrity | Image manifest referenced files that did not exist or duplicated the wrong subject (e.g. Unisex collection pointing at the same picture as the hero; Special Occasions reusing another slot's photo). The supplied `Images/` folder was unreferenced raw WhatsApp JPEGs/HEICs; some products had no usable photo. | Medium |
| 9 | Business accuracy | Pickup terms were not clearly separated from delivery; the page did not state “no walk-in store”; catalogue/brand disclaimer and payment (MTN/Orange) details were incomplete or inconsistent with flyers. | Medium |
| 10 | Engineering | No TypeScript strict check, no lint, no unit tests, no formatting config, no CI, no production build/deploy configuration for a real host, base-path handling or SPA fallback. Styles relied on per-screen `index.css` duplicates. | High |
| 11 | Content | Empty product descriptions/sizes/collections mixed with placeholder-ish copy; reviews/testimonials risked being mocked rather than sourced from real reviews; no structured data, sitemap, robots or social preview image. | Medium |
| 12 | Images | Original photos were large, had inconsistent names/aspect ratios and carried WhatsApp metadata; no optimised web assets existed. | Medium |

The legacy source tree (72 files, 396 KB) was **removed from the repository** before
committing. A copy was kept during migration outside the project at
`/tmp/opencode/legacy-backup/` with `README.legacy.md`; it is not part of the deliverable.
No code from the legacy screens was copied verbatim into the new app.

---

## 2. What was decided

The export was **rebuilt**, not patched, into one React + Vite single-page application
(ADR-001). The visual direction of the Magic Patterns screens — ivory/ink/gold editorial
palette, serif/sans pairing, section composition — was preserved as the design brief and
recreated as a component library with Tailwind v4 tokens
(see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)).

### Kept in spirit

- Page set and information architecture: Home, Shop, Product Detail, Collections, Sizes &
  Prices, Special Offers, About, Contact & Delivery, Order Review (plus a real Not Found
  page).
- Design language: champagne gold on ink and ivory, Cormorant Garamond + Jost, line-art
  bottle mark, gold italic emphasis lines, editorial section rhythm.
- Business rules found in the prototype and flyers: six sizes, standing multi-buy offers,
  dated anniversary promotion, Buea/out-of-town delivery, pickup, MTN/Orange payment,
  WhatsApp order hand-off.
- Shared data modules were rewritten and extended: `catalog.ts`, `collections.ts`,
  `config.ts`, `images.ts`, `promotions.ts`, plus `pricing.ts`, `cart.ts`, `whatsapp.ts`.

### Rebuilt or newly created

| Area | What was built |
| --- | --- |
| App shell | `src/App.tsx` with React Router 7 routes, basename from `BASE_URL`, `ScrollManager`, `*` Not Found route. |
| Routing & state | URL-driven shop filters (`useSearchParams`) with legacy aliases, shareable/reload-safe query strings. |
| Data layer | Typed, documented data files with a single pricing engine (`priceFor`, `cartTotals` via per-size DP), pure and unit-tested. |
| Order flow | Sanitised localStorage store (`sn-order-v1`), drawer, `/order` review with validation, preview, sent state and `wa.me` hand-off. No seeded data. |
| Product page | Real Not Found fallback, size/qty selection, multi-buy hint, upcoming price notice, direct WhatsApp order, related products, illustrated fallback for photo-less products. |
| Content pages | Collections, Sizes & Prices, Special Offers (live expiry), Wholesale & Starter Kits, About, Contact (delivery/payment/FAQ anchors), Home sections (incl. wholesale teaser), Google review invitation, honest online-only messaging. |
| SEO / metadata | `index.html` meta, Open Graph/Twitter, JSON-LD `OnlineStore`, `usePageMeta` per route, `og-image.jpg`, icons, manifest, generated `sitemap.xml` (35 canonical URLs at 30 Dec 2026) and `robots.txt`. |
| Hosting | `scripts/postbuild.mjs` (URL injection, Workers/Pages/GitHub Pages fallback, sitemap, robots), Cloudflare Workers Builds (primary), GitHub Actions CI and Pages deploy workflows, base-path-safe assets. |
| Quality | ESLint 9 flat config, Prettier, strict TypeScript, Vitest (61 tests at 30 Dec 2026), headless-Chrome QA sweeps. |
| Documentation | This `docs/` set and a new root README. |

### Discarded

- All `*.screen` and `.design` entry folders and their duplicate CSS.
- Magic Patterns preview harness files (`__mp-frame-entry.tsx`, `__mp-prototype-entry.tsx`,
  canvas file).
- Legacy `pages/` link directory and legacy `README.legacy.md`.
- `previewDate` override, placeholder email/`emailIsPlaceholder` fields, sample order
  seeding, `getProduct(...)!` non-null assertion, prop-drilled pseudo-router.
- Unoptimised image folder at repository root (`Images/` was moved to
  `assets/source-images/`).
- Unused images: only 40 optimised WebP assets are deployed (see
  [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md)).

---

## 3. Defect-by-defect resolution

| Original finding | Resolution in the new codebase | Where |
| --- | --- | --- |
| Per-screen duplication / no shell | One `PageShell`, shared `SiteHeader`, `SiteFooter`, `CartDrawer`, mobile order bar; pages under `src/pages/`. | `src/components/PageShell.tsx`, `src/pages/**` |
| No real routing / dead links | React Router `<BrowserRouter basename>`; all links via `<Link>`/`useNavigate`; generated sitemap; 404 fallback for GitHub Pages. | `src/App.tsx`, `scripts/postbuild.mjs`, `docs/DEPLOYMENT.md` |
| Seeded sample order | `/order` shows an explicit empty state when there are no lines; all inputs start empty; first delivery zone preselected. | `src/pages/OrderReview.tsx` |
| `c.email` / placeholder email | Contact renders real phones, WhatsApp, socials and review link from typed `siteConfig`; no email fields anywhere. | `src/data/config.ts`, `src/pages/ContactDelivery.tsx` |
| Frozen `previewDate` | Removed; `today()` reads the live local date; prices/promotions date-driven and injected for tests. | `src/lib/pricing.ts`, `src/data/catalog.ts`, `src/data/promotions.ts` |
| Stale shop filters | `audience`, `collection`, `q`, `sort` read from and written to the URL; legacy aliases (`for-her`, `for-him`, `women`, `men`, `unisex`) normalised. | `src/pages/Shop.tsx` |
| Crash on unknown product | `getProduct(id)` result checked; unknown id renders “Fragrance not found” with links back; invalid cart ids dropped by sanitisation and `cartTotals`. | `src/pages/ProductDetail.tsx`, `src/lib/cart.ts`, `src/lib/pricing.ts` |
| Broken/duplicated image references | Image manifest rebuilt for 36 verified WebP photo files (plus 2 wholesale flyer WebPs added later); the 36 original photos were perceptually matched to their originals; `productImage()` + `BottleArt` fallback for the 10 photo-less products; Unisex collection uses a distinct photo. | `src/data/images.ts`, `public/images/**`, `docs/CONTENT_AND_ASSETS.md` |
| Business accuracy | Online-only wording and “Pickup point only — we do not have a walk-in store” across pickup areas and FAQ; MTN merchant code and Orange details transcribed; catalogue disclaimer added; review link used instead of fake testimonials, later replaced with nine real permissioned Google reviews and a 4.9 / 26-review summary (ADR-022). | `src/data/config.ts`, pages |
| Missing engineering setup | Strict TS, ESLint, Prettier, Vitest, CI + deploy workflows, Node engines pinned; zero `npm audit` vulnerabilities. | `package.json`, `eslint.config.js`, `tsconfig.json`, `.github/workflows/**` |
| Missing SEO infrastructure | `index.html` meta + JSON-LD, per-route titles/descriptions, `og-image.jpg`, icons/manifest, sitemap/robots from post-build. | `index.html`, `src/lib/seo.ts`, `scripts/postbuild.mjs` |
| Huge/unoptimised originals | 87 source files archived in `assets/source-images/` (≈ 23 MB; the 7.4 MB wholesale PDF was recompressed to 233 KB for Git transport, not deployed); 40 WebP images in `public/images/` (≈ 3.3 MB) at display-appropriate dimensions; metadata stripped. | `assets/source-images/**`, `public/images/**` |

Additional issues found during QA and fixed in the rebuild:

- “Shop now” button crowded the mobile header → hidden below `lg`.
- Hero image alignment on desktop → full-bleed right-half layout.
- Special Offers flyer was awkward on mobile → inline image below heading; right-half
  artwork on desktop.
- Unisex collection tile repeated the hero photo → replaced with gallery photo `03.webp`.
- Primary price range and content mismatches in JSON-LD/FAQ/forms → corrected (e.g.
  `priceRange` “2,000–13,000 FCFA”, FR-CART-09/FR-CONT-07 doc alignment).
- Secondary text on dark at `/45` opacity fell below 4.5:1 → raised to `/60`.
- `postbuild.mjs` SITE_URL warning compared path incorrectly → compares pathname to base
  path.

---

## 4. Source inventory and destinations

| Original location | Destination | Notes |
| --- | --- | --- |
| `Images/` (84 files, 22 MB) + `whole sale/` (3 files, originally ≈ 7.6 MB) | `assets/source-images/` | Archive (87 files; handwritten PDF recompressed to 233 KB for GitHub upload limits), committed, not deployed. |
| — (selected 36 photos + 2 wholesale flyers) | `public/images/**/*.webp` | Converted, resized (wholesale flyers kept at original dimensions), metadata stripped. Mapping in [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md). |
| Business flyers | `src/data/config.ts`, `catalog.ts`, `promotions.ts` | Facts transcribed (phones, prices, bundles, delivery, pickup, payment, promo dates, product list). |
| Logo inside flyers | `src/components/Logo.tsx`, `public/icons/**`, `public/favicon*` | Recreated as SVG/type lockup + generated icons. |
| `*.screen/`, `*.design/`, `canvas/` | Removed (backup outside repo) | Rebuilt as components/pages. |
| `shared/**` | Replaced by `src/data/**`, `src/lib/**`, `src/components/**` | Rewritten with types, tests, sanitisation. |
| `pages/`, `README.legacy.md` | Removed | Replaced by `README.md` and `docs/`. |
| — | `README.md`, `docs/**`, `.github/workflows/**` | New. |

---

## 5. Migration verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass, zero warnings |
| `npm run format` | Pass |
| `npm test` | 33/33 pass (including 5 wholesale tests added 28 Dec 2026) |
| `npm audit` | 0 vulnerabilities |
| `npm run build` | Pass; Workers-mode build with sitemap 35 canonical URLs and `_headers` (default/Pages/GitHub Pages modes also verified) |
| Route sweep (13 routes × desktop 1440×900 + mobile 390×844, re-run 28 Dec 2026) | No console errors, broken images or horizontal overflow; correct titles/headings |
| Interaction flows (61 checks A–G) | All passed (cart/pricing, order flow, filters/URL, product detail, mobile overlays, contact/FAQ/anchors, persistence, offers/sizes) |
| Sub-path build `/s-n-fragrance-world/` + Pages-like 404 fallback | Direct deep links, query URLs, anchors, unknown path and client-side navigation all pass |
| Visual review of full-page screenshots | Reviewed and refined; nine reference captures in `docs/screenshots/` (plus wholesale page/teaser reviewed during 28 Dec 2026 QA) |

Details and the manual regression checklist are in [TESTING_AND_QA.md](TESTING_AND_QA.md).
