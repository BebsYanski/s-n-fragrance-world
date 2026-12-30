# Accessibility and SEO

This document describes the accessibility measures built into the site, the keyboard and
assistive-technology behaviour, and the search engine optimisation and structured data
strategy — including the known limits of a client-rendered static SPA.

---

## 1. Accessibility

Target: **WCAG 2.1 level AA** for the content and interactions the site provides. The
site is largely static marketing content with a few custom widgets (menus, drawer, filter
sheet, steppers, size radio groups, accordion). Accessibility was built in from the start
and verified by semantic review, keyboard checks and contrast calculations rather than a
full third-party audit (see §1.7).

### 1.1 Structure and semantics

- **Landmarks:** `<header>`, `<nav aria-label="Main">` / `<nav aria-label="Mobile">`,
  `<main id="main">` wrapping only the page content, `<footer>`.
- **Headings:** one `h1` per page (hero or page heading); sections use `h2`; subsections
  and cards use `h3`/`h4` in order. Headings are real `<h1>`–`<h3>` elements, not styled
  `div`s.
- **Skip link:** “Skip to content” is the first focusable element on every page; it is
  visually hidden until focused, then appears fixed at the top-left and jumps to `#main`.
- **Landmark/route announcements:** `document.title` changes per route so browser history
  and screen-reader page announcements reflect the current page.
- **Lists and tables:** navigation and footer links are lists; the Sizes & Prices table
  uses real `<table>` markup with selectable size buttons inside cells.
- **Language:** `<html lang="en">`.

### 1.2 Keyboard operation and focus

- All interactive elements are native `<button>`, `<a>`, `<input>`, `<select>`,
  `<textarea>` or links styled as buttons — no click-only `<div>`s.
- A visible focus indicator is provided globally:
  - dark surfaces: 2 px gold outline with 2 px offset (`:focus-visible`);
  - light surfaces (`.surface-light`): 2 px `gold-deep` outline;
  - button classes include `focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-gold`; `buttonClass()` is shared.
- **Overlays:**
  - Mobile menu and mobile filter sheet: close with **Escape**, lock background scrolling
    while open, and restore the previous scroll state on close.
  - Cart drawer: closes with Escape, its close button and the backdrop; locks scroll.
- **Custom controls:**
  - Size choosers use `role="radiogroup"` with `role="radio"` buttons and
    `aria-checked`; disabled unstocked sizes are `disabled`.
  - Quantity steppers have labelled “Decrease quantity” / “Increase quantity” buttons,
    disable at min (1) and max (99), and the value is `aria-live="polite"`.
  - Shop audience tabs expose tab semantics (`role="tab"`, `aria-selected`) and filter
    choices expose `aria-pressed`.
  - FAQ items are buttons with `aria-expanded` and `aria-controls`, panels with
    `role="region"` and `aria-labelledby` (`#faq-button-N`, `#faq-panel-N`).
  - Form errors use `role="alert"`, `aria-invalid` and `aria-describedby` linking the
    field to its error message.
- **Order of operations:** pressing Tab through the mobile menu, drawer or sheet follows
  DOM order; the overlays are rendered at the end of the shell so focus moves naturally
  into them when opened with a keyboard.

### 1.3 Colour and contrast

Token contrast ratios (computed from the hex values in `src/styles/index.css` using the
WCAG relative-luminance formula):

| Foreground | Background | Ratio | Normal-text AA (4.5:1) |
| --- | --- | --- | --- |
| `ink` `#16130f` | `ivory` `#fbf8f2` | 17.47 | Pass (AAA) |
| `body` `#4a4238` | `ivory` | 9.31 | Pass (AAA) |
| `muted` `#675e52` | `ivory` | 6.00 | Pass |
| `muted` | `cream` `#f4ede1` | 5.47 | Pass |
| `gold-deep` `#7d5d25` | `ivory` | 5.72 | Pass |
| `gold-deep` | `cream` | 5.21 | Pass |
| `bronze` `#9a5f27` | `ivory` | 4.90 | Pass |
| `gold` `#cfae74` | `ink` `#16130f` | 8.78 | Pass (AAA) |
| `gold-soft` `#e4cfa4` | `ink` | 12.13 | Pass (AAA) |
| `ivory` | `ink` | 17.47 | Pass (AAA) |
| `gold` | `ink-2` `#221d17` | 7.93 | Pass |
| `white` | `whatsapp` `#1f7a4d` | 5.32 | Pass |
| `ink` | `gold` (primary button) | 8.78 | Pass (AAA) |
| `danger` `#a3322a` | `ivory` | 6.50 | Pass |
| `danger` | `cream` | 5.92 | Pass |

White text on `whatsapp-dark` (`#186540`) hover is also above 4.5:1. Small secondary
text on dark surfaces uses `text-ivory/55`–`/75`; `/55` blends to ≈ 5.9:1 and `/60` to
≈ 6.8:1 against `ink`. Low-opacity text at `/45` (≈ 4.3:1) was raised to `/60` in the
footer, offers and notices, so all remaining secondary text tokens on `ink` are at or
above 5.9:1. Colour is never the only
means of conveying state: active navigation also has an underline and `aria-current`,
selected sizes have a border/background change and `aria-checked`, errors have text and
icons.

### 1.4 Motion

- `Reveal` uses framer-motion's `useReducedMotion()` and renders a plain `div` when the
  visitor prefers reduced motion (no fade/translate).
- `@media (prefers-reduced-motion: reduce)` in `src/styles/index.css` forces animation and
  transition durations to ~0 and disables smooth scrolling and smooth hash scrolling.
- No auto-playing video, carousels, parallax or flashing content.

### 1.5 Images and media

- Every content image has a descriptive `alt` written from what the photo shows; a
  product-card image link uses `aria-label="View <product name>"`.
- Decorative images (hero background overlays, offer flyer backgrounds, section art
  paired with text) use `alt=""`.
- The logo is a single `role="img"` with `aria-label="S & N Fragrance World"`; its
  internal SVG and text spans are not announced separately.
- Icons from lucide are `aria-hidden` when next to visible text; icon-only buttons
  (menu, close, bag, steppers) have `aria-label`s (e.g. “Open menu”, “Close menu”,
  “Open your order, N bottles”).
- No audio or video content.

### 1.6 Forms

- Labels are real `<label>` wrappers with visible text; inputs have appropriate
  `autocomplete` (`name`, `tel`) and `inputMode="tel"` for phone.
- The order form validates on send attempt; the error is placed next to the field with
  `role="alert"` and `aria-describedby`; focus is not silently moved away.
- The contact form textarea has `aria-invalid` and `aria-describedby` linked to its error.
- Buttons are `type="button"` unless they submit a form.

### 1.7 Reduced-testing caveats and known accessibility improvements

Accessibility was verified by code review, keyboard interaction during browser QA (Escape
closing menu/sheet/drawer, tab order, visible focus) and contrast calculations. Not yet
done:

- **Focus trap and return focus** in modal overlays (menu, filter sheet, cart drawer):
  background scroll is locked and Escape closes them, but Tab can move out of the overlay
  into the page behind it, and focus is not explicitly restored to the trigger on close.
  Recommended next step if overlays become more complex.
- **Automated axe/Lighthouse audit** in CI.
- **Live-region announcement** for cart changes (the badge updates visually; the stepper
  value is `aria-live`).
- **`aria-current` on FAQ/step** not applicable; heading hierarchy should be rechecked
  whenever new sections are added.
- Screen-reader testing on real devices (NVDA/VoiceOver/TalkBack) has not been performed.

---

## 2. Search engine optimisation

### 2.1 Strategy

The site is a client-rendered SPA but ships a fully featured **static HTML shell** in
`index.html`: title, description, canonical, Open Graph, Twitter card, icons, manifest,
JSON-LD `OnlineStore` and a `<noscript>` fallback are present before JavaScript runs, so
crawlers and social scrapers see the business identity and description even without
rendering. Page-specific titles and descriptions are then updated client-side per route.

### 2.2 Metadata

| Element | Value / behaviour |
| --- | --- |
| Homepage `<title>` | `S & N Fragrance World — 100% Undiluted Perfume Oils | Buea, Cameroon` |
| Other route titles | `<Page title> | S & N Fragrance World` via `usePageMeta()` — e.g. “All fragrances”, “Women's Fragrances”, “Baccarat Rouge — For Her Perfume Oil”, “Special Offers”, “Contact & Delivery & FAQ” etc. |
| Meta description | Static homepage description in `index.html`; replaced per route by `usePageMeta(title, description)` for Shop, Product, Collections, Sizes, Offers, About, Contact, Order and Not Found. Product descriptions include size range, the neutral/real description and WhatsApp ordering. |
| Canonical | `<link rel="canonical" href="__SITE_URL__">` → replaced with the public site URL at build. It always points to the home URL (SPA single document); per-route canonicals are not generated. |
| Open Graph | `og:type=website`, `og:site_name`, `og:locale=en_CM`, title, description, `og:url` (`__SITE_URL__`), `og:image` (`__SITE_URL__og-image.jpg`, 1200×630 with width/height/alt). Static for all routes. |
| Twitter | `twitter:card=summary_large_image`, title, description, image. Static for all routes. |
| Theme / robots | `theme-color=#16130f`; `robots: index, follow`. |
| Icons | `favicon.ico`, `favicon.svg`, PNG 16/32, `apple-touch-icon.png`, web manifest with 192/512 icons, `theme_color`/`background_color`. |

**Limitation:** because there is no server-side rendering/prerendering, the served HTML
for `/fragrance/baccarat-rouge` still has the homepage title/description/OG tags until
JavaScript replaces `document.title` and the description meta. Google executes JS and
indexes the updated title; social scrapers and some non-JS crawlers typically use the
static tags. The sitemap gives every route its own URL. If per-route link previews become
important, add build-time prerendering (e.g. `vite-plugin-ssg`-style prerender or a static
site generator) — see [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md).

### 2.3 Structured data

`index.html` embeds JSON-LD `OnlineStore`:

- `name` “S & N Fragrance World”, `alternateName` “S&N Fragrance World”,
  `slogan` “Creating Memories That Last”;
- `description`, `url` (`__SITE_URL__`), `image` (og image), `logo` (512 icon);
- `foundingDate` `"2025-12-12"`, `founder` (Person: Melvis Yome Orenge Sakwe, jobTitle
  Founder, `alumniOf` University of Buea, founder portrait) and `member` (founder plus
  Bebongnchu Yannick Nkwetta, Business & Finance Partner, with portrait images);
- `telephone` `["+237652279222","+237680244748","+237694695314"]`;
- `priceRange` `"2,000–13,000 FCFA"`, `currenciesAccepted` `"XAF"`,
  `paymentAccepted` `"MTN Mobile Money, Orange Money"`;
- `areaServed` Cameroon; `address` PostalAddress locality Buea, region South-West,
  country CM (no street address — online-only);
- `sameAs` TikTok profile and Google review link; `telephone` lists all three business
  numbers (`652 279 222`, `680 244 748`, `694 695 314`).

There are no `Product`/`Offer` snippets (prices are dated and traffic goes to WhatsApp),
no fake `AggregateRating` or reviews. Keep the JSON-LD values in sync with `siteConfig`
(phone numbers, socials, price range) when they change.

### 2.4 Crawlability

- **`robots.txt`** (generated): allows all user agents and points to
  `<siteUrl>sitemap.xml`.
- **`sitemap.xml`** (generated at build): 35 `<url>` entries — 9 canonical static routes
  (`/`, `/shop`, `/collections`, `/sizes-prices`, `/offers`, `/custom-blends`,
  `/wholesale`, `/about`, `/contact`) and 26 `/fragrance/<id>` products; each with
  `<lastmod>` = build date (UTC), `<changefreq>` and `<priority>` (home 1.0, shop 0.9,
  collections/offers 0.8, sizes/wholesale/custom-blends 0.7, contact 0.6, products 0.6,
  about 0.5). Filtered/search shop query
  URLs (audience, collection, sort, search) are excluded because `usePageMeta`
  canonicalizes them to `/shop`, so listing them would submit duplicates whose declared
  canonical differs.
- **Canonical origin and redirects:** `https://snfragranceworld.com/` is the single
  canonical origin in HTML, Open Graph, JSON-LD, sitemap and robots. On Cloudflare
  Workers, `worker/index.ts` returns **301** redirects to the same path/query on the
  apex for plain HTTP, `www.snfragranceworld.com` and the legacy `workers.dev` hostname;
  `usePageMeta` keeps `<link rel="canonical">` and `og:url` route-aware and strips query
  strings/hashes so filtered shop views point to `/shop`.
- **SPA deep links:** On Cloudflare Workers (recommended), Static Assets serves
  `index.html` with **HTTP 200** at the original URL for routes without a matching file;
  Cloudflare Pages uses `_redirects` for the same result. The shared HTML shell carries
  the home-page static meta, with per-route titles/descriptions/canonical applied by
  React after mount (non-JS social scrapers still see the static home tags — see §2.2).
  On the GitHub Pages fallback, `404.html` resolves client-side routing;
  see [DEPLOYMENT.md](DEPLOYMENT.md) §4 for the trade-off (first hit returns HTTP 404
  status with the app HTML).
- **Clean URLs:** history routing (no `#!`), lowercase kebab-case product slugs.
- **Semantic content:** real headings, descriptive link text (`aria-label`s on image
  links), product names and prices present in the DOM after render.
- **`<noscript>`:** gives business name, WhatsApp link, phone numbers and location for
  non-JS visitors/crawlers.
- **Web manifest** (`site.webmanifest`) with name, short name, icons, theme/background
  colours, `display: standalone`, `start_url: "/"`.

### 2.5 Performance as SEO

- Single small JS/CSS bundle; images are compressed WebP with dimensions constrained to
  display sizes; lazy loading below the fold; self-hosted fonts with `font-display: swap`.
- No render-blocking third-party requests.
- Layout is stable (explicit aspect ratios/containers) to avoid large layout shifts.

### 2.6 Local SEO notes

- The business is online-only with a real local presence in Buea; the structured data
  correctly uses `OnlineStore` with locality/region/country and no storefront street
  address. The Google Business Profile review link is surfaced throughout the site.
- The homepage title includes “Buea, Cameroon” and product-type keywords (“100%
  Undiluted Perfume Oils”).
- Consider adding NAP consistency with the Google Business Profile (name, phone,
  locality) and a `sameAs` entry for the Google Business Profile / Facebook page once the
  real Facebook URL is known.
