# Documentation

Documentation for the S & N Fragrance World online storefront. Every document describes
the system as built and the reasoning behind it, so a new developer, designer, or the
business owner can understand, operate and extend the site.

## Reading order

| # | Document | Read it when you need… |
| --- | --- | --- |
| 1 | [SRS.md](SRS.md) | The complete requirements baseline: what the system does, for whom, under which rules, and how each requirement is verified |
| 2 | [ARCHITECTURE.md](ARCHITECTURE.md) | How the code is organised and how data flows from `src/data` to the browser and the WhatsApp message |
| 3 | [DECISIONS.md](DECISIONS.md) | Why each significant choice was made (ADRs) and what was traded off |
| 4 | [CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md) | How to edit products, sizes, prices, multi-buy offers and dated promotions, and exactly how prices are calculated |
| 5 | [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) | Where every business fact and photograph came from, the image provenance table, and what copy is still pending confirmation |
| 6 | [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Colours, typography, spacing, components, motion and responsive rules |
| 7 | [DEPLOYMENT.md](DEPLOYMENT.md) | How Cloudflare Workers Builds (recommended), Cloudflare Pages and the GitHub Pages fallback publish the site, and how to configure a custom domain or a local production build |
| 8 | [TESTING_AND_QA.md](TESTING_AND_QA.md) | What is tested automatically, what was verified in a real browser, and a manual checklist for future changes |
| 9 | [ACCESSIBILITY_AND_SEO.md](ACCESSIBILITY_AND_SEO.md) | Accessibility features, keyboard behaviour, metadata, structured data and sitemap strategy |
| 10 | [AUDIT_AND_MIGRATION.md](AUDIT_AND_MIGRATION.md) | What was wrong with the Magic Patterns export, what was rebuilt, kept, moved or removed |
| 11 | [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md) | Known constraints, open items for S & N to confirm, and suggested future work |

## Conventions used in the documents

- **MUST / SHOULD / MAY** follow RFC 2119 usage in the SRS.
- Requirement identifiers: `FR-` functional, `NFR-` non-functional, `BR-` business rule,
  `DR-` data requirement, `RISK-` risk.
- File paths are relative to the repository root unless stated otherwise.
- Monetary amounts are in **FCFA** (XAF, Central African CFA franc), always shown as
  whole numbers with thousands separators (e.g. `13,000 FCFA`).
- Dates are ISO `YYYY-MM-DD` in data and local time; the site uses the visitor's live
  clock and has no preview-date override.
- “For Her / For Him / Unisex” are customer-facing labels for the audiences `women`,
  `men` and `unisex` in code.

## Other root files

- [../README.md](../README.md) — project overview, quick start, scripts, routes.
- [../.github/workflows/ci.yml](../.github/workflows/ci.yml) — PR/push quality gate.
- [../.github/workflows/deploy.yml](../.github/workflows/deploy.yml) — GitHub Pages build and deploy.

## Screenshots

The `screenshots/` folder holds a few reference captures taken during browser QA on
17 December 2026 (Chrome headless, 1440×900 desktop and 390×844 mobile):

| File | View |
| --- | --- |
| `home-desktop.jpg`, `home-mobile.jpg` | Home page above the fold |
| `shop-desktop.jpg` | Shop with filters and product grid |
| `product-mobile.jpg` | Product detail on mobile |
| `offers-desktop.jpg` | Special offers with active anniversary promotion |
| `contact-desktop.jpg` | Contact, delivery, payment and FAQ |
| `order-drawer.jpg` | Order drawer after adding an item |
| `order-sent.jpg` | WhatsApp-ready order state |
| `mobile-menu.jpg` | Mobile navigation overlay |
