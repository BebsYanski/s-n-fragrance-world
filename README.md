# S & N Fragrance World — Online Storefront

Official marketing and ordering website for **S & N Fragrance World**, an online-only
perfume-oil boutique based in Buea, Cameroon. Customers browse 26 fragrances in six
bottle sizes, build an order selection, and send it to the business on WhatsApp for
confirmation, payment (MTN Mobile Money / Orange Money) and Saturday delivery across
Cameroon — or pickup at the Buea pickup point. The site also presents the wholesale
perfume-oil price list and Bronze, Silver and Gold reseller starter kits. A guided
`/custom-blends` request page lets customers describe a custom blend (30 ml or 50 ml)
and hand off to WhatsApp, and a persistent WhatsApp button stays within reach on every
page. The home page features real Google reviews (4.9 from 26 reviews, captured
30 December 2026) transcribed from the business's review screenshots.

> **Production:** Cloudflare Workers with Static Assets via Workers Builds — <https://snfragranceworld.com/> (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) §5.1). HTTP, `www` and the legacy `workers.dev` hostname redirect permanently to the apex domain.
>
> **Live fallback:** GitHub Pages — <https://bebsyanski.github.io/s-n-fragrance-world/>

![Home page (desktop)](docs/screenshots/home-desktop.jpg)

## What is in this repository

| Area                      | Location                              | What it is                                                                                                    |
| ------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Storefront app            | `src/`                                | React 18 + TypeScript single-page application                                                                 |
| Catalogue & business data | `src/data/`                           | Products, prices, sizes, promotions, wholesale/starter-kit data, contact and payment settings, image manifest |
| Business logic            | `src/lib/`                            | Date-driven pricing, multi-buy optimiser, order store, WhatsApp message builder, SEO helper                   |
| UI components             | `src/components/`, `src/pages/`       | Layout, product cards, cart drawer, sticky WhatsApp action, eleven routes                                     |
| Build & post-build        | `scripts/postbuild.mjs`               | Cloudflare `_headers`/`_redirects` or GitHub `404.html`, URL injection, `sitemap.xml`, `robots.txt`           |
| Deployable assets         | `public/`                             | 40 Web-optimised WebP images (photographs, founders, wholesale flyers), logo/icons, OG image, web manifest    |
| Source photographs        | `assets/source-images/`               | 87 business source files: 84 photos/flyers + wholesale flyers and selling-plan PDF (not deployed)             |
| Review source material    | `assets/reviews/`                     | Supplied Google review screenshots and review video (archive only; not deployed)                              |
| CI/CD                     | `.github/workflows/`, `wrangler.toml` | GitHub Actions for checks and GitHub Pages fallback; Cloudflare Workers Builds via `wrangler.toml`            |
| Documentation             | `docs/`                               | SRS, architecture, ADRs, content provenance, QA, deployment, design system                                    |

## Tech stack

- **React 18.3** + **React Router 7** (declarative mode) + **Vite 8** + **TypeScript 5.9**
- **Tailwind CSS v4** with design tokens in `src/styles/index.css`
- **framer-motion 11** for restrained reveal/drawer transitions (respects `prefers-reduced-motion`)
- **lucide-react** icons; self-hosted **Cormorant Garamond** and **Jost** fonts via `@fontsource`
- **Vitest 5** unit tests; **ESLint 9** + **Prettier 3**
- Static hosting on **Cloudflare Workers** with Static Assets (recommended: Workers Builds, Douala PoP, SPA routing) or **GitHub Pages** (fallback) — no server, no database, no third-party requests at runtime

## Quick start

Requires **Node.js 22.18 or newer** (the post-build script imports TypeScript data directly
using Node's built-in type stripping).

```bash
npm install
npm run dev          # http://localhost:5173
```

| Script                                    | Purpose                                                                                                                |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                             | Start the Vite dev server                                                                                              |
| `npm run build`                           | Type-check, build to `dist/`, then run the post-build (SPA fallback, sitemap, robots, site URL)                        |
| `npm run preview`                         | Serve the production build locally on port 4173                                                                        |
| `npm run typecheck`                       | `tsc --noEmit`                                                                                                         |
| `npm run lint`                            | ESLint                                                                                                                 |
| `npm test` / `npm run test:watch`         | Vitest unit tests (pricing, promotions, cart, WhatsApp messages, discounts, custom blends, wholesale/starter-kit data) |
| `npm run format` / `npm run format:write` | Prettier check / write                                                                                                 |

### Building for a host

The recommended Cloudflare Workers build is served from the domain root:

```bash
WORKERS_CI=1 BASE_PATH=/ SITE_URL=https://snfragranceworld.com/ npm run build
```

This emits `dist/_headers` (no `_redirects` or GitHub `404.html`); `wrangler.toml`
uploads `dist/` as Worker Static Assets with `not_found_handling =
"single-page-application"`. `worker/index.ts` runs first (`run_worker_first = true`) to
redirect HTTP, `www.snfragranceworld.com` and the legacy `workers.dev` hostname to
`https://snfragranceworld.com/` before serving assets through the `ASSETS` binding.
Workers Builds sets `WORKERS_CI=1` automatically and runs `npx wrangler deploy`.
`SITE_URL` must be set as a build variable to `https://snfragranceworld.com/` for
production.

A Cloudflare Pages build is also supported: `CF_PAGES=1 BASE_PATH=/ SITE_URL=https://s-n-fragrance-world.pages.dev/ npm run build`
emits `_redirects` and `_headers`.

The GitHub Pages fallback lives at `https://bebsyanski.github.io/s-n-fragrance-world/`, so
its build is parameterised by the sub-path:

```bash
BASE_PATH=/s-n-fragrance-world/ \
SITE_URL=https://bebsyanski.github.io/s-n-fragrance-world/ \
npm run build
```

`BASE_PATH` sets Vite's `base` and React Router's `basename`; `SITE_URL` is substituted
into canonical, Open Graph, Twitter and JSON-LD URLs and used for the sitemap. The GitHub
Pages deploy workflow derives both automatically from the repository name. Full details
are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Routes

| Path                    | Page                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                     | Home: hero, welcome, collections, featured fragrances, why S & N, active offer, story, custom-blends teaser, founders teaser, wholesale teaser, reviews, CTA |
| `/shop`                 | All fragrances, filterable by audience, collection, size and budget, with search and sort (state kept in the URL)                                            |
| `/fragrance/:productId` | Product detail: photo or illustrated bottle, size selector, live price, multi-buy hint, add to order, direct WhatsApp order, related fragrances              |
| `/collections`          | Curated audience, mood and occasion collections                                                                                                              |
| `/sizes-prices`         | Size guide, price table, multi-buy bundles, 50ml price notice                                                                                                |
| `/offers`               | Live promotions (date-driven), website visitor offer (`#website-offer`) and standing multi-buy offers                                                        |
| `/custom-blends`        | Guided custom-blend request form (30 ml/50 ml) with validation, live WhatsApp preview and hand-off                                                           |
| `/wholesale`            | Wholesale price list, Bronze/Silver/Gold reseller starter kits, suggested resale prices, payment and delivery notes                                          |
| `/about`                | Brand story, approach and founders/partner team (`#team`)                                                                                                    |
| `/contact`              | Contact channels, delivery, pickup point, payment details, FAQ (`#delivery`, `#payment`, `#faq`), inquiry form                                               |
| `/order`                | Order review: edit quantities, delivery or pickup, validation, WhatsApp message preview, send, sent state                                                    |
| `*`                     | Not found                                                                                                                                                    |

## How ordering works

1. The visitor picks fragrances, sizes and quantities. The selection is stored in the
   browser (`localStorage` key `sn-order-v1`) — there is no account and no server.
2. Multi-buy offers (standing and active promotional rules) are applied automatically to
   the cheapest combination, mixing fragrances of the same size. A visitor-offer code
   (for example `SNWEB5`, when its configured campaign is active) can be applied from the
   offer bar, the Special Offers page, `?offer=CODE`, or the order review page; it is
   applied to the retail perfume-oil subtotal after multi-buy savings and is also shown
   in the WhatsApp message. The current campaign terms are a proposed configuration and
   are pending business confirmation.
3. On `/order` the visitor enters their name, chooses **Saturday delivery** (Within Buea
   1,000 FCFA, Out of town 1,500 FCFA) or **pickup** at Moki's Garage, Buea (pickup
   point only — there is no walk-in store).
4. “Send order on WhatsApp” opens `wa.me/237652279222` with a pre-filled, itemised order
   message. The page states clearly that the order is confirmed only when S & N replies.
5. Payment is made after confirmation by MTN Mobile Money or Orange Money, with a
   screenshot forwarded on WhatsApp.
6. Wholesale perfume-oil orders and starter kits are not added to the cart: the
   `/wholesale` page shows the price list and package contents and opens WhatsApp with a
   pre-filled enquiry; the business confirms contents, total and delivery on WhatsApp.

There is no online payment gateway and no order is stored on a server; see
[docs/SRS.md](docs/SRS.md) for the full requirements and
[docs/DECISIONS.md](docs/DECISIONS.md) for the rationale.

## Updating business content

Almost everything the business changes day to day is plain data — no component edits needed:

| To change…                                                                   | Edit                                         |
| ---------------------------------------------------------------------------- | -------------------------------------------- |
| Prices, sizes, multi-buy offers                                              | `src/data/catalog.ts` → `SIZES`, `MULTI_BUY` |
| Products, audiences, collections membership, featured flags                  | `src/data/catalog.ts` → `PRODUCTS`           |
| Promotions (with start/end dates, optional cart rule)                        | `src/data/promotions.ts`                     |
| Website visitor offer (code, percent, dates, terms, caps)                    | `src/data/discounts.ts`                      |
| Phone numbers, WhatsApp number, delivery fees, pickup, payment, socials, FAQ | `src/data/config.ts`                         |
| Wholesale price list, starter-kit packages, suggested resale prices          | `src/data/wholesale.ts`                      |
| Collection names/descriptions/visibility                                     | `src/data/collections.ts`                    |
| Founder/partner bios, roles, stats and portraits                             | `src/data/founders.ts`, `src/data/images.ts` |
| Which product photo to use (or none, for the illustrated bottle)             | `src/data/images.ts`                         |
| Colours, fonts, tokens                                                       | `src/styles/index.css`                       |

Detailed guides, rules and caveats are in [docs/CATALOGUE_AND_PRICING.md](docs/CATALOGUE_AND_PRICING.md)
and [docs/CONTENT_AND_ASSETS.md](docs/CONTENT_AND_ASSETS.md).

## Documentation

| Document                                                           | Contents                                                                                                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [docs/SRS.md](docs/SRS.md)                                         | **Software Requirements Specification** — scope, stakeholders, functional and non-functional requirements, business rules, data model, use cases, traceability, risks |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)                       | System context, containers/components, data flow, routing, build pipeline, rendering and state strategy                                                               |
| [docs/DECISIONS.md](docs/DECISIONS.md)                             | Architecture Decision Records (ADRs) with context, decision, consequences                                                                                             |
| [docs/CATALOGUE_AND_PRICING.md](docs/CATALOGUE_AND_PRICING.md)     | Catalogue schema, pricing and promotion engine, order rules, WhatsApp message format                                                                                  |
| [docs/CONTENT_AND_ASSETS.md](docs/CONTENT_AND_ASSETS.md)           | Source and transcription of every business fact, photograph provenance and mapping, copy pending business confirmation                                                |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)                     | Brand direction, colour and type tokens, components, motion, responsive behaviour                                                                                     |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)                           | Cloudflare Workers Builds setup (recommended), Cloudflare Pages alternative, GitHub Pages fallback, workflows, base path, SPA fallback, custom domain and rollback    |
| [docs/TESTING_AND_QA.md](docs/TESTING_AND_QA.md)                   | Automated tests, static checks, browser QA coverage and results, manual test checklist                                                                                |
| [docs/ACCESSIBILITY_AND_SEO.md](docs/ACCESSIBILITY_AND_SEO.md)     | Accessibility measures, keyboard/focus behaviour, SEO and structured data strategy                                                                                    |
| [docs/AUDIT_AND_MIGRATION.md](docs/AUDIT_AND_MIGRATION.md)         | Audit of the Magic Patterns export, defects fixed, what was discarded and why                                                                                         |
| [docs/LIMITATIONS_AND_ROADMAP.md](docs/LIMITATIONS_AND_ROADMAP.md) | Known limitations, items awaiting confirmation from the business, suggested next steps                                                                                |
| [docs/README.md](docs/README.md)                                   | Documentation index and reading order                                                                                                                                 |

## Deployment

**Recommended: Cloudflare Workers Builds (Static Assets).** Connect
`BebsYanski/s-n-fragrance-world` in the Cloudflare dashboard (Workers & Pages → Create →
Workers → Import a repository). Settings:

- **Build command:** `npm run build` (Cloudflare installs dependencies itself)
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`
- **Build variables:** `NODE_VERSION=22`, `BASE_PATH=/`,
  `SITE_URL=https://snfragranceworld.com/`

`wrangler.toml` uploads `dist/` as Static Assets with
`not_found_handling = "single-page-application"` for SPA routing, `worker/index.ts`
handles canonical-host redirects, and the post-build emits `_headers` for caching and
security. Cloudflare builds every push to `main` and serves
the site from its Douala PoP; no GitHub Actions workflow or secrets are needed. A classic
Cloudflare Pages project is also supported (`CF_PAGES=1`, `_redirects`). Step-by-step
instructions and the CLI alternative are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) §5.1.

**Fallback: GitHub Pages.** Pushes to `main` trigger **Deploy to GitHub Pages**
(`.github/workflows/deploy.yml`): install → type-check, lint, test → build with the
derived base path and site URL → upload `dist/` → deploy. **CI** (`.github/workflows/ci.yml`)
runs the same checks plus formatting on pull requests and pushes. Enable Pages under
_Settings → Pages → Build and deployment → Source: GitHub Actions_.

Both hosts can run side by side while Cloudflare is being verified. Full details
are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## License and ownership

Private business website for S & N Fragrance World. All brand photographs, product labels,
logo and copy belong to S & N Fragrance World. Fragrance names are used only to describe
the scent each perfume oil is matched to; S & N Fragrance World is not affiliated with the
brands those names belong to.
