# Catalogue, Pricing and Order Rules — Maintenance Guide

Everything a maintainer needs to change products, prices, offers and business settings
without touching UI components. The requirement baseline is in [SRS.md](SRS.md) §3–§5;
this guide explains the concrete data formats and calculations.

> **Golden rule:** prices, products, promotions, contact details, delivery fees and FAQ
> copy live in `src/data/`. If you find yourself editing a number inside a component or
> page, stop and move it to data first.

---

## 1. File map

| File | What it controls | Imported by |
| --- | --- | --- |
| `src/data/catalog.ts` | `SIZES`, `MULTI_BUY`, `AUDIENCES`, `PRODUCTS`, helpers | App pages, `pricing.ts`, `scripts/postbuild.mjs` (sitemap) |
| `src/data/collections.ts` | `COLLECTIONS`, `getCollection`, `collectionHref` | Shop, Collections, Home, footer helpers |
| `src/data/promotions.ts` | `PROMOTIONS` (dated offers + optional cart rules) | `pricing.ts`, offers/home/UI via pricing functions |
| `src/data/config.ts` | `siteConfig` (contacts, delivery, pickup, payment, FAQ, notice, testimonials) | Pages, components, `whatsapp.ts`, `index.html` is hand-kept in sync for SEO/JSON-LD |
| `src/data/wholesale.ts` | Wholesale price list, starter-kit packages, suggested resale prices, wholesale payment details, resale/margin helpers | Wholesale page, Home teaser, `wholesale.test.ts` |
| `src/data/images.ts` | `IMAGES` manifest, `asset()`, `productImage()` | Components, pages, collections/promotions |
| `public/images/**` | Deployed WebP files | `images.ts` paths |
| `assets/source-images/**` | Original business photos/flyers (not deployed) | Reference only |
| `index.html` | Static SEO meta, JSON-LD, noscript | Copied and post-processed at build |

> `catalog.ts` must remain free of imports and browser globals: `scripts/postbuild.mjs`
> imports it directly with Node 22 to build the sitemap.

---

## 2. Sizes and prices (`SIZES`)

```ts
export const SIZES: SizeOption[] = [
  { ml: 6, prices: [{ from: '2000-01-01', price: 2000 }], scale: 0.52, hint: 'Discover a scent' },
  // …
  {
    ml: 50,
    prices: [
      { from: '2000-01-01', price: 10000 },
      { from: '2026-12-01', price: 13000 },
    ],
    scale: 1,
    hint: 'Best for daily wear',
  },
]
```

| Field | Meaning |
| --- | --- |
| `ml` | Bottle size in millilitres; must match `SizeMl` union (`6｜10｜15｜20｜30｜50`). |
| `prices` | Price history entries `{ from: 'YYYY-MM-DD', price: number }`. The active price on date `on` is the entry with the greatest `from` value that is `<= on`. Entries may be listed in any order. |
| `scale` | Relative bottle height used by size illustrations (0.52 for 6 ml … 1 for 50 ml). |
| `hint` | Short use-case label shown in the size picker / price page. |

### How to change a price

- **Immediate change:** either edit the current entry's `price` (if you do not need
  history) or add a new entry with today's date and the new price. Older entries can stay
  for history.
- **Scheduled change:** add an entry with a future `from` date. Until then the old price
  applies; product detail shows an “upcoming price” notice from `upcomingPrice(ml)`; on
  the date the new price applies everywhere, including carts and messages.
- **New size:** add to `SIZES`, extend the `SizeMl` union, ensure `ALL_SIZES` in `catalog.ts`
  includes it, and review `BottleArt` scales, `SizeSelector`, `SizesPrices` page copy and
  `ProductDetail` size guide. Existing products get it automatically if `ALL_SIZES` is
  used; otherwise add it per product.

Current scheduled price: **50 ml = 13,000 FCFA from 2026-12-01** (10,000 before), from the
business's price-change flyer.

---

## 3. Products (`PRODUCTS`)

Products are created with the internal helper `p(id, name, audience, popularity, tint, collections, extra?)`:

```ts
p('baccarat-rouge', 'Baccarat Rouge', 'women', 2, '#d99a6c', ['bold-intense', 'special-occasions', 'gifts'], {
  featured: true,
}),
```

| Parameter / field | Description |
| --- | --- |
| `id` | Lowercase kebab-case slug used in `/fragrance/<id>`. **Never change an existing id casually** — it breaks shared links and the sitemap. Add a new product and remove the old one instead, or keep a redirect. |
| `name` | Display name exactly as the business writes it (e.g. “9PM Rebel”, “Victoria Secret Sugar Baby”). |
| `audience` | `'women'｜'men'｜'unisex'`. Determines the default audience collection (`for-her`/`for-him`/`unisex`) and the shop tabs. |
| `popularity` | Lower number = shown earlier in “Most popular” sorting and related products. **Provisional editorial ranking** — update from real sales. |
| `tint` | Hex oil colour for the illustrated bottle fallback (`BottleArt`) when there is no photo. |
| `collections` | Array of collection ids this product belongs to. The audience collection id is prepended automatically by `p()`. Valid non-audience ids: `everyday`, `special-occasions`, `gifts`, `fresh-clean`, `sweet-sensual`, `bold-intense` (see `src/data/collections.ts`). |
| `extra.family` | Optional fragrance family string, e.g. `'Floral'`. Currently `null` (not supplied by the business). |
| `extra.description` | Optional marketing description. Empty string falls back to `describe()` → “100% undiluted perfume oil, bottled in Cameroon.” **Do not invent notes or claims.** |
| `extra.notes` | `{ top: string[], middle: string[], base: string[] }`. Empty until the business supplies them; product page renders a notes block only when non-empty. |
| `extra.sizes` | Subset of `SizeMl[]`; defaults to `ALL_SIZES` (all six sizes). |
| `extra.featured` | `true` ranks the product first in shop default sorting and makes it eligible for the homepage Featured section, which shows the top 4 by popularity among featured products (`Home.tsx` passes `count={4}`). Currently 7 products are flagged: Pink Chiffon, Victoria Secret Sugar Baby, Yara Candy, Baccarat Rouge, Creed Aventus, Club de Nuit and Oud Dove. |

### Adding a product

1. Add a `p(...)` line in `PRODUCTS` under the right audience comment block.
2. Optional: add a photo `public/images/products/<id>.webp` (portrait, ~700×933 or
   608×1080, WebP, stripped of metadata) and map `'<id>': asset('images/products/<id>.webp')`
   in `IMAGES.products` in `src/data/images.ts`. Without a photo the product automatically
   uses the illustrated bottle.
3. If you add a photo file, **also commit the original** to `assets/source-images/` and
   record the mapping in [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).
4. Run `npm test` and `npm run build`; the sitemap, shop, collections, related products
   and search update automatically.

### Removing or renaming a product

- Removing from `PRODUCTS` is safe for the app: stale cart lines are dropped by
  `cartTotals` and `sanitise`, and `/fragrance/<old-id>` shows “Fragrance not found”.
- Renaming `id` breaks old URLs; prefer keeping the id and changing only `name`.

### Helpers in `catalog.ts`

- `getProduct(id)` → product or `undefined`.
- `audienceLabel(a)` → short label (`For Her`, `For Him`, `Unisex`).
- `audienceTitle(a)` → page title (`Women's Fragrances`, etc.).
- `describe(product)` → description or neutral fallback.
- `relatedTo(product, count = 4)` → same-audience products by popularity, excluding self.
- `productsInCollection(id)` → accepts audience ids and collection ids.

### Collections (`src/data/collections.ts`)

Each collection has `id`, `name`, `kind` (`audience｜mood｜occasion`), `line`, `description`,
`image`, `visible`, `onHome`. Current collections:

| ID | Kind | On home | Image source |
| --- | --- | --- | --- |
| `for-her` | audience | yes | `images/collections/for-her.webp` |
| `for-him` | audience | yes | `images/collections/for-him.webp` |
| `unisex` | audience | yes | `images/gallery/03.webp` (two roll-on bottles; avoids repeating the hero photo) |
| `everyday` | occasion | yes | `images/collections/everyday.webp` |
| `special-occasions` | occasion | yes | `images/collections/special-occasions.webp` |
| `gifts` | occasion | yes | `images/collections/gifts.webp` |
| `fresh-clean` | mood | no | `images/collections/fresh-clean.webp` |
| `sweet-sensual` | mood | no | `images/collections/sweet-sensual.webp` |
| `bold-intense` | mood | no | `images/collections/bold-intense.webp` |

- Audience collections link to `/shop?audience=women|men|unisex`; others to
  `/shop?collection=<id>`.
- Every visible collection must contain at least one product. Collection tags are
  editorial (see ADR-014) and **pending business confirmation**.
- The post-build sitemap includes every curated (non-audience) collection id that appears
  on at least one product.

---

## 4. Multi-buy offers (`MULTI_BUY`)

```ts
export const MULTI_BUY = [
  { ml: 6, quantity: 3, price: 5000 },
  { ml: 10, quantity: 4, price: 10000 },
  { ml: 20, quantity: 3, price: 13000 },
  { ml: 30, quantity: 2, price: 14000 },
]
```

- Rules apply **per bottle size**, and bottles of different fragrances **mix freely**
  within the same size.
- Add a rule by appending an entry; the pricing engine, product-detail hint, size page,
  offers page and tests pick it up. `multiBuySaving(ml, quantity)` powers the “was / save”
  display on the Sizes & Prices page for exact-quantity matches.
- A single bottle of a size with a rule still pays the unit price; only exact/optimised
  combinations trigger savings.

---

## 5. Promotions (`PROMOTIONS`)

```ts
{
  id: 'anniversary-bundles',
  type: 'anniversary',                 // 'bundle' | 'limited' | 'seasonal' | 'anniversary' | 'gift'
  title: 'One-Year Anniversary Bundles',
  kicker: 'Celebrating 1 year',
  description: '…',
  startDate: '2026-12-12',
  endDate: '2026-12-20',
  image: IMAGES.promoAnniversary,
  deals: [
    { title: '4 × 3ml bottles', price: 5000, originalPrice: null, valueNote: '…', cartRule: null },
    {
      title: '5 × 10ml bottles',
      price: 10000,
      originalPrice: null,
      valueNote: 'Normally 4 for 10,000 FCFA — one extra bottle free.',
      cartRule: { ml: 10, quantity: 5, price: 10000 },
    },
  ],
  terms: ['Valid 12 – 20 December 2026.', 'While stock lasts.', 'Availability confirmed on WhatsApp.'],
  featuredRank: 2,
}
```

### Status rules

| Condition (local date `on`) | Status | Behaviour |
| --- | --- | --- |
| `on > endDate` | `expired` | Hidden everywhere; `cartRule` ignored. |
| `on < startDate` | `upcoming` | Shown in the “Coming soon” list on `/offers`; no cart effect; not in homepage band or header bar. |
| `startDate <= on <= endDate` | `active` | Eligible for homepage band, header announcement bar, `/offers` lead and cart rule. |

- Start and end dates are **inclusive**. An active promotion with the highest
  `featuredRank` is the single featured promotion (`featuredPromotion()`).
- `livePromotions()` returns active promotions first (by `featuredRank` descending), then
  upcoming ones (never expired).
- `daysLeft(p, on)` returns whole days until `endDate` (`0` on the last day; UI shows
  “Last day”).
- A promotion with only informational deals (like 4 × 3 ml, an anniversary-only size not
  in `SIZES`) shows fine; only deals with a `cartRule` affect prices. The cart rule applies
  to **all 10 ml bottles** in any fragrances during the active period, replacing/competing
  with the standing 4 × 10 ml rule via the cheapest-combination DP.

### State as of 28 December 2026

| Promotion | Dates | Status | Notes |
| --- | --- | --- | --- |
| One-Year Anniversary Bundles (`anniversary-bundles`) | 2026-12-12 → 2026-12-20 | **Expired** (auto-hidden since 21 Dec 2026) | 5 × 10 ml cart rule no longer applied; 4 × 3 ml informational. Flyer image `promo-anniversary.webp`; used by tests with injected dates inside the range. |
| Anniversary Sales — An Extra Gift With Every Purchase (`anniversary-gift`) | 2026-12-01 → 2026-12-12 | **Expired** (auto-hidden) | Kept in data as a record; no cart rule. |

No limited-time promotion is active on 28 Dec 2026; `/offers` shows the standing multi-buy
offers and the “no limited-time offers” note, and the header announcement bar is absent.

### Adding a promotion

1. Add a new object to `PROMOTIONS` with a unique `id`, valid ISO dates, image reference
   (add a flyer WebP to `public/images/` and `IMAGES` if needed), deals, terms and
   `featuredRank` (higher wins when several are active).
2. Optional `cartRule` on a deal: `{ ml, quantity, price }` — applied to every cart while
   the promotion runs.
3. Run `npm test`. Existing tests in `pricing.test.ts` use an injected fixed date
   (`2026-12-14`) for the anniversary rule; add a test for any new rule using an injected
   `on` date so tests do not depend on the real clock.
4. Announcement bar, home band, offers page and cart update automatically.

### Expired / old promotions

Do not delete history immediately unless you want to; expired promotions are invisible to
visitors and harmless. Removing them from the array is safe once you no longer need the
record. Remember promotion text can be referenced in tests.

### Visitor offers (`src/data/discounts.ts`, `src/lib/discounts.ts`)

Website visitor offers are separate from dated `PROMOTIONS` and multi-buy rules. A
campaign defines `code`, `percent`, inclusive `startDate`/`endDate`, optional
`minSubtotal`/`maxDiscount`, `terms` and `featured`.

- Status follows the same inclusive-date rule (`upcoming`/`active`/`expired`); only active
  featured campaigns are shown in the site-wide bar and on `/offers#website-offer`.
- Codes are normalised (trim, uppercase, strip non-alphanumerics except `-`) and matched
  case-insensitively. Claimed code and banner dismissal live in localStorage
  (`sn-offer-code-v1`, `sn-offer-dismissed-v1`); `?offer=CODE` claims a valid code.
- `discountAmountFor(subtotal, campaign)` = `min(round(subtotal × percent / 100), maxDiscount)`
  (whole FCFA), returning `null` below `minSubtotal` or for non-positive subtotals.
- `applyVisitorDiscount(subtotal, code, on)` is applied **after** `cartTotals()` using its
  `subtotal` (retail perfume oils after multi-buy savings). Delivery, wholesale, starter
  kits and custom blends are never discounted. `cartTotals()` itself is unchanged.
- The order message adds `Website offer (CODE, N%): −X FCFA` and
  `Subtotal after offer: Y FCFA` before delivery/total lines.
- The shipped `SNWEB5` campaign (5% off, 1 Dec 2026 – 28 Feb 2027) is a **proposed
  configuration pending business confirmation**; edit or remove it in
  `src/data/discounts.ts`.

---

## 6. Pricing engine (`src/lib/pricing.ts`)

### 6.1 Clock

`today()` returns local `YYYY-MM-DD` from `new Date()`. There is no preview-date override
(removed from the legacy config, see ADR-005). All pricing functions take an optional `on`
parameter defaulting to `today()`; tests pass explicit dates.

### 6.2 Price resolution

```
priceFor(ml, on):
  entries = SIZES[ml].prices.filter(p => p.from <= on).sort(from desc)
  return entries[0]?.price ?? SIZES[ml].prices[0].price
```

`upcomingPrice(ml, on)` returns the earliest entry with `from > on`, or `null`.
`lowestPrice(sizes, on)` is the minimum of `priceFor` across given sizes (used for budget
filter and price sorting).

### 6.3 Cart totals algorithm

`cartTotals(lines, on)`:

1. **Validate:** drop lines whose `productId` is not in `PRODUCTS`.
2. **List total:** `Σ priceFor(line.ml, on) × line.qty` over valid lines (no offers).
3. **Aggregate quantities per size:** `bySize[ml] += qty` across all fragrances.
4. **Rules for a size:** every `MULTI_BUY` entry for that size, labelled e.g.
   `3 × 6ml for 5,000 FCFA`, plus every `cartRule` from promotions with
   `promoStatus(p, on) === 'active'`, labelled `<Promotion title>: 5 × 10ml for 10,000 FCFA`.
5. **Optimal cost per size (dynamic programming):**

   ```
   best[0] = { cost: 0, used: [] }
   for n = 1..qty:
     best[n] = best[n-1] + unitPrice(ml, on)
     for each rule r with r.quantity <= n:
       candidate = best[n - r.quantity] + r.price
       if candidate is cheaper: best[n] = candidate (append r.label)
   ```

   The DP allows mixing single bottles and multiple applications of any rules, so the
   globally cheapest combination is always chosen.
6. **Totals:** `subtotal = Σ best[bySize[ml]].cost`; `savings = listTotal − subtotal`;
   `applied` = summary of rule labels with counts; `count = Σ qty`.

### 6.4 Worked examples

| Cart | List total | Rules considered | Charged subtotal | Savings |
| --- | --- | --- | --- | --- |
| 1 × 10 ml | 3,000 | — | 3,000 | 0 |
| 4 × 10 ml (any mix) | 12,000 | 4 for 10,000 | 10,000 | 2,000 |
| 2 × 10 ml Pink Chiffon + 2 × 10 ml Baccarat Rouge | 12,000 | 4 for 10,000 across both | 10,000 | 2,000 |
| 3 × 6 ml (any mix) | 6,000 | 3 for 5,000 | 5,000 | 1,000 |
| 2 × 30 ml | 16,000 | 2 for 14,000 | 14,000 | 2,000 |
| 3 × 20 ml | 15,000 | 3 for 13,000 | 13,000 | 2,000 |
| 5 × 10 ml on 14 Dec 2026 (promo active) | 15,000 | 4 for 10,000 + 1 unit = 13,000; promo 5 for 10,000 | 10,000 | 5,000 |
| 5 × 10 ml on 21 Dec 2026 (promo expired) | 15,000 | 4 for 10,000 + 1 unit = 13,000 | 13,000 | 2,000 |
| 6 × 10 ml on 14 Dec 2026 | 18,000 | promo 5 for 10,000 + 1 unit = 13,000 vs 4-rule + 2 units = 16,000 | 13,000 | 5,000 |
| 50 ml × 1 on 30 Nov 2026 | 10,000 | — | 10,000 | 0 |
| 50 ml × 1 on 1 Dec 2026 | 13,000 | — | 13,000 | 0 |

Delivery is **not** part of `cartTotals`; it is added on `/order` and in the WhatsApp
message.

### 6.5 Formatting

- `fcfa(n)` → `n.toLocaleString('en-US') + ' FCFA'` (e.g. `13,000 FCFA`).
- `formatDate('2026-12-17')` → `17 December 2026`.
- `formatRange(start, end)` → `12 – 20 December 2026` when start and end are in the same
  month and year; otherwise `<day> <month> – <day> <month> <year>` (e.g.
  `28 December – 5 January 2027`).

---

## 7. Order selection and review rules

### 7.1 Selection store (`src/lib/cart.ts`)

- localStorage key: **`sn-order-v1`** (JSON array of `{ productId, ml, qty }`).
- Adding an existing `productId + ml` increments quantity; other combinations append.
- `MAX_QTY = 99` per line. Quantities are floored; quantity `<= 0` removes the line.
- Drawer open state is separate from persisted lines. `cart.add()` sets `open: true`.
- On load `sanitise()` accepts only known product ids, catalogue sizes, and finite
  quantities ≥ 1, then clamps to 1–99. Invalid JSON or storage exceptions yield `[]`.
- If `localStorage.setItem` fails (private mode, quota), the in-memory selection still
  works for the visit.

### 7.2 Review page (`src/pages/OrderReview.tsx`)

- Empty selection → empty state with a link to `/shop`; no seeded data.
- Delivery method ids: `buea` (default, 1,000 FCFA), `out-of-town` (1,500 FCFA), or
  `pickup` (0 FCFA, collection at Moki's Garage, Buea, Tuesday–Friday 9:00 AM–4:00 PM,
  pickup point only).
- Required validation: **location** when a delivery zone is selected and the user has
  attempted to send. Error text: “Please tell us where to deliver.” shown with
  `role="alert"`; sending is blocked.
- Name and instructions optional. Fields: name (`autocomplete="name"`), location
  (placeholder e.g. “Molyko, Buea”), instructions textarea.
- “Preview message” reveals the exact text in a `<pre>`.
- Sending calls `window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')` and
  switches to the sent state; the review link is offered in the sent state.

### 7.3 WhatsApp message format (`buildOrderMessage`)

```
Hello S & N Fragrance World!

My name is Ngozi.

I would like to place the following order:

1. Product: Pink Chiffon
   Size: 10ml
   Quantity: 2
   Price: 3,000 FCFA each

2. Product: Baccarat Rouge
   Size: 10ml
   Quantity: 2
   Price: 3,000 FCFA each

Items: 12,000 FCFA
Multi-buy savings: −2,000 FCFA
Subtotal: 10,000 FCFA
Delivery (Within Buea): 1,000 FCFA
Total: 11,000 FCFA

Delivery Location: Molyko, Buea
Instructions: Call when close

Please confirm availability and delivery arrangements.

Thank you!
```

Variations:

- The `My name is …` line is omitted if the name is blank.
- The `Items` / `Multi-buy savings` lines appear only when `savings > 0`.
- When an active visitor offer is applied, `Website offer (SNWEB5, 5%): −150 FCFA` and
  `Subtotal after offer: 2,850 FCFA` appear between `Subtotal` and the delivery line, and
  the total uses the discounted subtotal.
- Delivery line uses the zone label: `Delivery (Within Buea): 1,000 FCFA` or
  `Delivery (Out of town (anywhere in Cameroon)): 1,500 FCFA`.
- Delivery location line is omitted for pickup, and instead:
  `Collection: Pickup at Moki's Garage, Buea (Tuesday to Friday, 9:00 AM – 4:00 PM)`.
- Empty location in preview shows `Delivery Location: To be shared`; sending is blocked
  until a location is entered.
- Instructions line is omitted when blank.
- Direct product page WhatsApp order is a shorter message:
  `Hello S & N Fragrance World!\n\nI would like to order:\nProduct: …\nSize: …ml\nQuantity: …\nPrice: … FCFA each\n\nPlease confirm availability and delivery arrangements.\n\nThank you!`
- Quick chat messages: `Hello S & N Fragrance World! <text>`.
- Encoding: `https://wa.me/237652279222?text=${encodeURIComponent(text)}`.

If you change the message template, update `src/lib/whatsapp.test.ts` and the manual QA
checklist in [TESTING_AND_QA.md](TESTING_AND_QA.md).

---

## 8. Wholesale and starter-kit data (`src/data/wholesale.ts`)

Wholesale content is separate from the retail catalogue and the cart: `/wholesale` is an
informational page whose buttons open WhatsApp with a pre-filled enquiry. All numbers live
in `src/data/wholesale.ts` (pure data/helpers, like `catalog.ts`).

| Export | Contents |
| --- | --- |
| `WHOLESALE_PRICE_LIST` | Minimum order with bottles: `3 ml × 12 = 6,000`; `6 ml × 12 = 18,000`; `10 ml × 10 = 20,000`; `15 ml × 6 = 18,000` FCFA (from the wholesale price-list flyer). |
| `WHOLESALE_WITHOUT_BOTTLES` | Copy explaining that nozzle bottles are available in 100 ml and 50 ml and oil-only orders/pricing are handled on WhatsApp. |
| `RESELLER_UNIT_PRICES` | Buying price / suggested selling price per bottle from the handwritten Starter Kit plan: 3 ml 500/1,000; 6 ml 800/2,000; 10 ml 1,500/3,000; 15 ml 3,000/5,000; 30 ml 6,000/8,000; 50 ml 8,000/10,000. |
| `STARTER_KITS` | Bronze (50,000), Silver (75,000) and Gold (100,000) packages with their tier label, flyer contents (`includes[{ml, quantity}]`) and extras. |
| `WHOLESALE_PAYMENT` | Starter-kit Mobile Money details from the flyer: MTN/MOMO `652 279 222` (Moses Tumbu), Orange `699 466 539` (Manebo Daniel), plus the instruction to confirm pack and total on WhatsApp first. |
| `WHOLESALE_DELIVERY_NOTE` | Nationwide delivery from Buea; timing/cost confirmed on WhatsApp. |
| `suggestedSellingPrice(ml)` | Looks up the plan's suggested selling price for a size. |
| `starterKitResaleValue(kit)` | Sum of `quantity × suggestedSellingPrice(ml)` across the kit's bottles. |
| `starterKitProjectedMargin(kit)` | `starterKitResaleValue(kit) − kit.price` (before delivery and other costs). |

**Source discrepancy and editing rule.** The December 2026 flyer is authoritative for
starter-kit contents and package prices. The handwritten plan (June 2026) has different
Silver/Gold quantities and older stated totals, so the site computes resale values and
margins from the flyer contents × the plan's suggested unit selling prices: Bronze
86,000 / 36,000; Silver 138,000 / 63,000; Gold 182,000 / 82,000 FCFA. Do not paste the
plan's older Silver/Gold totals into the page unless the flyer contents change back.
`src/lib/wholesale.test.ts` asserts the price-list rows, package prices, suggested prices
and computed values. See [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md) §1.1 for the full
comparison.

To update wholesale content: edit the arrays/objects in `wholesale.ts`, update the
expected values in `wholesale.test.ts`, and check `/wholesale`, the Home teaser and the
FAQ entry in `config.ts`.

---

## 9. Business configuration (`siteConfig` in `src/data/config.ts`)

| Key | Used for | Notes |
| --- | --- | --- |
| `name`, `shortName`, `tagline`, `secondaryTagline`, `statement`, `description`, `location`, `businessModel` | Brand copy across pages/footer/messages | `businessModel: 'online'` documents online-only status. |
| `contact.phones` | Footer, contact page, wholesale page, JSON-LD (`index.html` duplicated) | Display format `652 279 222`; footer builds `tel:+237…`. Current list: `652 279 222`, `680 244 748`, `694 695 314` (last from the wholesale flyer). |
| `contact.whatsappNumber`, `whatsappDisplay` | All WhatsApp links and messages | International format without `+`: `237652279222`. **Confirm this is the WhatsApp line when changing phones.** |
| `reviewUrl` | Testimonials, Contact, footer, sent state, JSON-LD `sameAs` | `https://g.page/r/CdPXeaIeL9g_EBM/review`. |
| `googleReviews` | Home Testimonials summary | `{ rating: 4.9, count: 26, capturedOn: '2026-12-30', listingUrl: 'https://maps.google.com/?cid=4600478827980380115' }`; from supplied screenshots. |
| `social[]` | Contact page, footer, JSON-LD `sameAs` (TikTok) | TikTok URL normalised to `@sn_fragrance_world`; Facebook uses a search URL fallback until the real page URL is known. |
| `delivery.zones[]` | Order page delivery options, fees, message, contact page | `{ id, label, fee, note }`; `buea` 1,000; `out-of-town` 1,500. |
| `delivery.terms[]`, `summary`, `days`, `estimatedPeriod` | Contact `#delivery` and FAQ | Saturdays only; agency rule; alternative-method disclaimer. |
| `pickup` | Order pickup option, message, contact page, FAQ | `location: "Moki's Garage, Buea"`, `days`, `hours`, `note: 'Pickup point only — we do not have a walk-in store.'` |
| `payment.methods[]` | Contact `#payment`, order sidebar | MTN: number `683 315 497`, name `Sakwe Melvis`, merchantCode `*126*4*802390*amount#`; Orange: `692 358 645`, `Yannick Bebongnchu`. |
| `productFacts[]`, `productCautions[]` | Product detail, about | From labels: 100% undiluted oil perfume, bottled in Cameroon, long-lasting, premium value; external use only, avoid eyes, keep from heat/flame. |
| `catalogueNotice` | Footer, product pages | “Our perfume oils are named after the scent each one is matched to. S & N Fragrance World is not affiliated with the brands those names belong to.” **Business to confirm wording.** |
| `testimonials[]` | Home | Nine real Google reviews transcribed verbatim from supplied screenshots with permission: `{ quote, name, rating, source: 'Google' }`; seven 5★ and two 4★. Do not edit quotes or invent ratings; add/remove only with customer permission. |
| `faq[]` | Contact `#faq` accordion | 12 Q&As; includes physical store, availability, payment, custom blends, review guidance, website visitor offers, wholesale/starter kits and oil without bottles. |

**Duplicated facts to keep in sync manually:** `index.html` contains static meta
description, Open Graph/Twitter copy and JSON-LD (`OnlineStore`: telephones, priceRange,
paymentAccepted, address, sameAs) that mirror `siteConfig`. If phones, socials, payment
methods or the business name change, update `index.html` too. (A future improvement is to
generate these from config at build time.)

---

## 10. Images (`src/data/images.ts`)

- `asset(path)` prefixes the current Vite base path (`import.meta.env.BASE_URL`) and
  normalises slashes. Always use `asset()` for files in `public/`.
- `IMAGES` lists every image used by pages; `IMAGES.products[productId]` maps only
  products that have photographs (16 of 26). `productImage(id)` returns `null` otherwise,
  triggering `BottleArt`.
- To add a product photo: convert to WebP, place in `public/images/products/`, add to
  `IMAGES.products`. To remove one, delete the entry (and optionally the file); the
  illustration returns automatically.
- Do not reference `assets/source-images/` from code — those files are not deployed.

---

## 11. Change checklist

After any catalogue/pricing/promotion change:

1. `npm run format` (or `npm run format:write`), `npm run typecheck`, `npm run lint`.
2. `npm test` — update/extend tests for new rules; use injected dates, never rely on
   today's real date.
3. `npm run build` — check `[postbuild]` line (site URL, base, sitemap entries).
4. Spot-check locally (`npm run dev` or `npm run preview`):
   - `/shop` counts and filters,
   - affected `/fragrance/<id>` prices and multi-buy hints,
   - `/sizes-prices`, `/offers` (dates/expiry), header announcement bar,
   - `/wholesale`: price list, starter-kit contents/computed resale values, payment details, WhatsApp links,
   - add to order → drawer totals → `/order` preview message,
   - `index.html` static meta if contact/social/payment facts changed.
5. For a promotion that starts/ends in the future, verify with unit tests using dates
   before start, inside the range, on the last day and after end.
6. Commit with a clear message; push to `main` triggers Cloudflare Workers Builds (primary) and the GitHub Pages fallback workflow.
