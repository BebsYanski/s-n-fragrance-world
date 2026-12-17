# Content and Asset Provenance

This document records where every business fact, piece of copy and photograph on the site
came from, how the original material was processed, and which content is still provisional
or awaiting confirmation from S & N Fragrance World.

**Source material:** the 84 files supplied in the business's `Images/` folder (WhatsApp
photos, product label photos, price-list and promotion flyers) plus the Google review link
provided by the owner: `https://g.page/r/CdPXeaIeL9g_EBM/review`.

Originals are archived unmodified in [`assets/source-images/`](../assets/source-images/)
(84 files, ≈ 22 MB). They are **not** part of the deployed site.

---

## 1. Business facts transcribed from business material

| Fact | Value used on the site | Where used | Source material |
| --- | --- | --- | --- |
| Business name | S & N Fragrance World (short “S&N”) | Everywhere | Flyers, labels |
| Taglines | “Creating Memories That Last”; “A brand you can trust”; “Where Every Scent Tells a Story.” | Logo/footer/meta | Flyers, labels |
| Business model | Online-only boutique based in Buea, Cameroon; no walk-in store | Home, About, Contact, footer, JSON-LD | Owner instruction + delivery flyer pickup terms |
| Product nature | 100% undiluted oil perfume, bottled in Cameroon, long-lasting fragrance, premium quality at great value | Home, About, product detail | Labels and flyers |
| Product cautions | For external use only; avoid contact with eyes; keep away from heat and flames | Product detail | Product labels |
| Phone numbers | `652 279 222`, `680 244 748` | Footer, Contact, JSON-LD (`+237…`), noscript | Flyers |
| WhatsApp ordering line | `+237 652 279 222` (`237652279222`) | All order/chat links | First phone number on flyers; owner confirmed the line is used for WhatsApp (to be re-confirmed if numbers change) |
| Location | Buea, Cameroon | Header, footer, Contact, JSON-LD | Flyers |
| TikTok | `@sn_fragrance_world` → `https://www.tiktok.com/@sn_fragrance_world` | Footer, Contact, JSON-LD `sameAs` | Flyers print “@s&nfragrance_world” / “sn_fragrance world”; normalised to a valid URL handle (see §5) |
| Facebook | “S&N Fragrance World” with a Facebook search URL fallback | Footer, Contact | Flyer shows a Facebook icon/name but no usable URL (see §5) |
| Google review link | `https://g.page/r/CdPXeaIeL9g_EBM/review` | Home reviews, Contact, footer, sent state, JSON-LD `sameAs` | Link supplied by the owner |
| Sizes | 6, 10, 15, 20, 30, 50 ml | Shop, product detail, sizes page | Price-list flyer / labels |
| Single-bottle prices | 6 ml 2,000; 10 ml 3,000; 15 ml 4,000; 20 ml 5,000; 30 ml 8,000; 50 ml 13,000 FCFA (from 1 Dec 2026; 10,000 before) | Everywhere | Price-list flyer + 50 ml price-change flyer effective 2026-12-01 |
| Standing multi-buy offers | 3 × 6 ml 5,000; 4 × 10 ml 10,000; 3 × 20 ml 13,000; 2 × 30 ml 14,000 FCFA (mixable same-size bottles) | Product hints, drawer, sizes page, offers, messages | Price-list flyer |
| Catalogue | 26 fragrances with audiences — 11 For Her, 11 For Him, 4 Unisex (see SRS Appendix B) | Shop, sitemap, etc. | Price-list flyer |
| Custom blends | Available on request in 30 ml and 50 ml; message on WhatsApp | About, FAQ, Sizes page | Business flyers / note |
| Anniversary promotion | “One-Year Anniversary Bundles”, 12–20 Dec 2026: 4 × 3 ml for 5,000 FCFA (anniversary-only size), 5 × 10 ml for 10,000 FCFA (normally 4 for 10,000) | Offers, Home band, header bar, cart rule | Anniversary flyer `WhatsApp Image 2026-12-11 at 9.02.20 AM.jpeg` (duplicate `IMG-20261211-WA0016.jpg`) |
| Earlier anniversary gift promo | 1–12 Dec 2026: extra gift with every purchase, special gifts for frequent and big buyers | Not shown (expired; retained in data) | Earlier anniversary flyer / PSA |
| Delivery | Saturdays only; within Buea 1,000 FCFA; out of town (anywhere in Cameroon) 1,500 FCFA via recognised transport agencies; delivery period confirmed on WhatsApp; S & N not liable for alternative customer-requested methods | Contact `#delivery`, FAQ, `/order`, messages | Delivery flyer |
| Pickup point | Moki's Garage, Buea; Tuesday–Friday, 9:00 AM–4:00 PM; **pickup point only — no walk-in store** | Contact `#delivery`, FAQ, `/order`, messages | Delivery flyer + owner instruction |
| MTN Mobile Money | 683 315 497, Sakwe Melvis; merchant code `*126*4*802390*amount#` | Contact `#payment`, `/order` sidebar, FAQ | Payment section of flyers |
| Orange Money | 692 358 645, Yannick Bebongnchu | Contact `#payment`, `/order` sidebar, FAQ | Payment section of flyers |
| Payment timing | Pay after order confirmation; forward a screenshot of payment on WhatsApp | Contact, `/order`, FAQ, messages | Business process stated on flyers / owner |
| Availability rule | Sending the order does not confirm it; S & N checks and confirms availability on WhatsApp before payment | `/order`, FAQ, message | Business process |
| Catalogue disclaimer | “Our perfume oils are named after the scent each one is matched to. S & N Fragrance World is not affiliated with the brands those names belong to.” | Footer, product detail | Drafted to reflect how the oils are named (to be confirmed by the business) |

---

## 2. What was added editorially (not in the source material)

The following were written for the website to make it usable and professional. They do not
introduce facts about the business and should be reviewed by the owner.

| Content | Location | Note |
| --- | --- | --- |
| About page narrative (“Our story”, “Our philosophy”, “Our commitment to you”, “Our approach to fragrance”, “Our vision”) | `src/pages/AboutUs.tsx` | Deliberately avoids inventing founding dates, founder names, awards or customer numbers. Paraphrases the brand's values, product nature, ordering process and delivery terms from the flyers. |
| Home section copy (hero, welcome, why choose, story, CTA) | `src/pages/home/*.tsx` | Marketing paraphrases of the same facts. |
| FAQ answers (9 items) | `src/data/config.ts` | Each answer restates facts from flyers/config (sizes, ordering, delivery, pickup, confirmation, payment, custom blends, choosing a fragrance, reviews). |
| Collection names/lines/descriptions and product collection tags | `src/data/collections.ts`, `src/data/catalog.ts` | Provisional merchandising aids (ADR-014). |
| Product fallback description | `describe()` in `src/data/catalog.ts` | “100% undiluted perfume oil, bottled in Cameroon.” used until real descriptions are supplied. |
| Page titles and meta descriptions | `src/lib/seo.ts`, each page | SEO copy grounded in the transcribed facts. |
| Image `alt` texts | Pages, components, `IMAGES.gallery` | Describe the actual visible content of the business's photos. |
| 404 / empty-state / validation / sent-state microcopy | Pages, components | Functional UX text. |
| `og-image.jpg` composition | `public/og-image.jpg` | Social preview built from the business's own hero photograph. |

---

## 3. Deployed image assets

All displayed photographs come from the business's own images. Originals live in
`assets/source-images/`; only the WebP files below (plus the generated `og-image.jpg` and
icons) are deployed from `public/`.

| Deployed file (`public/…`) | Dimensions (px) | Original source (`assets/source-images/…`) | Placement |
| --- | --- | --- | --- |
| `images/hero.webp` | 1600×1506 | `IMG-20261217-WA0124.jpg` | Home hero; OG image base |
| `images/welcome.webp` | 900×1063 | `IMG-20261217-WA0109.jpg` | Home welcome |
| `images/story.webp` | 960×1280 | `WhatsApp Image 2026-12-05 at 2.07.46 PM.jpeg` | Home & About story (Pink Chiffon + Custom Blend bottles) |
| `images/craft.webp` | 810×1080 | `IMG-20261217-WA0097.jpg` | Fallback artwork for the Home offers band and the Special Offers lead when no promotion is active |
| `images/about-wide.webp` | 1500×2000 | `IMG-20261217-WA0060.jpg` | About page wide image |
| `images/promo-anniversary.webp` | 1000×1094 | `WhatsApp Image 2026-12-11 at 9.02.20 AM.jpeg` (identical copy: `IMG-20261211-WA0016.jpg`) | Anniversary promotion flyer (Home band, Offers) |
| `images/products/eden-juicy-apple.webp` | 700×933 | `IMG-20261217-WA0056.jpg` | Product |
| `images/products/pink-chiffon.webp` | 608×1080 | `IMG-20261217-WA0073.jpg` | Product |
| `images/products/now-women.webp` | 700×933 | `IMG-20261217-WA0115.jpg` | Product |
| `images/products/yara-candy.webp` | 700×933 | `IMG-20261217-WA0062.jpg` | Product |
| `images/products/yum-bougie-marshmallow.webp` | 700×1244 | `IMG-20261217-WA0053.jpg` | Product |
| `images/products/lady-million.webp` | 700×933 | `IMG-20261217-WA0057.jpg` | Product |
| `images/products/baccarat-rouge.webp` | 700×1244 | `IMG-20261217-WA0050.jpg` | Product |
| `images/products/creed-aventus.webp` | 700×933 | `IMG-20261217-WA0054.jpg` | Product |
| `images/products/club-de-nuit.webp` | 700×933 | `IMG-20261217-WA0107.jpg` | Product |
| `images/products/9pm-rebel.webp` | 700×933 | `IMG-20261217-WA0081.jpg` | Product |
| `images/products/bleu-de-chanel.webp` | 608×1080 | `IMG-20261217-WA0070.jpg` | Product |
| `images/products/amouage-guidance-46.webp` | 700×933 | `IMG-20261217-WA0092.jpg` | Product |
| `images/products/hibiscus-mahajad.webp` | 700×933 | `IMG-20261217-WA0095.jpg` | Product |
| `images/products/oud-dove.webp` | 700×933 | `IMG-20261217-WA0042.jpg` | Product |
| `images/products/armani-my-way.webp` | 700×933 | `IMG-20261217-WA0063.jpg` | Product |
| `images/products/mad-about-you.webp` | 700×933 | `IMG-20261217-WA0074.jpg` | Product |
| `images/collections/for-her.webp` | 900×1200 | `IMG-20261217-WA0068.jpg` | Collection For Her |
| `images/collections/for-him.webp` | 900×1200 | `IMG-20261217-WA0121.jpg` | Collection For Him |
| `images/collections/everyday.webp` | 900×1200 | `IMG-20261217-WA0060.jpg` | Collection Everyday Wear |
| `images/collections/special-occasions.webp` | 900×1063 | `IMG-20261217-WA0109.jpg` | Collection Special Occasions |
| `images/collections/gifts.webp` | 810×1080 | `IMG-20261217-WA0112.jpg` | Collection Gift Selections |
| `images/collections/fresh-clean.webp` | 810×1080 | `IMG-20261217-WA0074.jpg` | Collection Fresh & Clean |
| `images/collections/sweet-sensual.webp` | 900×1200 | `IMG-20261217-WA0061.jpg` | Collection Sweet & Sensual |
| `images/collections/bold-intense.webp` | 810×1080 | `IMG-20261217-WA0100.jpg` | Collection Bold & Intense |
| `images/gallery/01.webp` | 800×1067 | `IMG-20261217-WA0102.jpg` | Gallery (manifest; roll-ons on mirrored stand with roses) |
| `images/gallery/02.webp` | 800×1067 | `IMG-20261217-WA0076.jpg` | Gallery (hand holding blue-label roll-on) |
| `images/gallery/03.webp` | 800×1067 | `IMG-20261217-WA0094.jpg` | Unisex collection image; gallery (two 10 ml roll-ons) |
| `images/gallery/04.webp` | 800×1067 | `IMG-20261217-WA0086.jpg` | Gallery (gift bag with four roll-ons) |
| `images/gallery/05.webp` | 800×1067 | `IMG-20261217-WA0121.jpg` | Gallery (two 9PM Rebel 50 ml bottles) |
| `images/gallery/06.webp` | 800×1067 | `IMG-20261217-WA0061.jpg` | Gallery (two roll-ons above mirror tray and roses) |

**Totals:** 36 WebP files, ≈ 2.9 MB on disk (hero is the largest at ≈ 373 KB). All 36
were matched back to their source original with a perceptual cosine-similarity check
(all matches scored 1.000; script used during migration, kept outside the repository).

The `IMAGES.gallery` array holds six curated shots: `gallery/05.webp` currently backs the
Home final call-to-action background image and `gallery/03.webp` is the Unisex collection
image; the other four are ready for future gallery sections and are listed here for
completeness.

### Generated brand assets

| File | How it was made |
| --- | --- |
| `public/og-image.jpg` (1200×630) | Composed from the business hero photograph with the site's ink/gold palette. |
| `public/icons/icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon.svg` | Generated from the recreated S & N monogram/bottle mark matching the flyer logo. |
| `Logo.tsx` | SVG line-art bottle mark + typographic “S&N / FRAGRANCE WORLD / Creating Memories That Last” lockup, recreated from the flyer logo so it stays crisp at any size and needs no raster crop. |

---

## 4. Image selection decisions

- **36 of 84 originals are deployed.** The rest are product/duplicate shots, flyer text
  images (used as information sources, not page art), or lower-quality variants that did
  not add value. Keeping every original out of `public/` keeps the deploy small and avoids
  exposing unused or metadata-bearing files.
- **Shared sources are intentional:**
  - `IMG-20261217-WA0060.jpg` → `about-wide.webp` and `collections/everyday.webp`
  - `IMG-20261217-WA0121.jpg` → `collections/for-him.webp` and `gallery/05.webp`
  - `IMG-20261217-WA0061.jpg` → `collections/sweet-sensual.webp` and `gallery/06.webp`
  - `IMG-20261217-WA0074.jpg` → `products/mad-about-you.webp` and `collections/fresh-clean.webp`
  - `IMG-20261217-WA0109.jpg` → `welcome.webp`, `collections/special-occasions.webp`
  - `IMG-20261217-WA0094.jpg` → `gallery/03.webp` (also used for the Unisex collection)
- **Unisex collection image:** originally `collections/unisex.webp` duplicated the hero
  photograph (`WA0124`), which made the homepage repeat the same picture in two adjacent
  sections. `public/images/collections/unisex.webp` was removed and the unisex collection
  points to `images/gallery/03.webp` (`WA0094`, two roll-on bottles) instead.
- **Special Occasions image:** points to `collections/special-occasions.webp` (`WA0109`),
  correcting the legacy manifest that reused the craft photo for that slot.
- **16 products have photographs; 10 use the illustrated bottle** (`BottleArt`, tinted
  from the product's `tint` colour, no brand logos):
  `vs-sugar-baby`, `vs-pure-seduction`, `212-vip-women`, `musk-tahara`,
  `212-vip-men`, `hypnotic-poison`, `gucci-rush-men`, `nebras`,
  `jo-malone-nectar-honey`, `chanel-no-5`.
  If the business supplies good photos for these, add them as described in
  [CATALOGUE_AND_PRICING.md](CATALOGUE_AND_PRICING.md) §3.
- **Duplicates and unused originals:** e.g. `IMG-20261211-WA0016.jpg` duplicates the
  anniversary flyer `WhatsApp Image 2026-12-11 at 9.02.20 AM.jpeg`; other flyers
  (`WhatsApp Image 2026-12-03 …`, `… 7.30.30 AM …`, `… 7.38.25 AM …`) and the remaining
  `IMG-*` / `WhatsApp Image *` files are information sources, alternates, duplicates or
  photos not selected for the site. All 84 remain in `assets/source-images/`.
- **Processing:** originals were resized to the widths shown above (preserving aspect
  ratio), converted to WebP at quality settings giving small files, with EXIF/WhatsApp
  metadata removed. No generative editing, retouching or AI-created imagery was used.
- **Alt text:** written from the visible content of each photograph; decorative images use
  `alt=""`.

---

## 5. Normalisations, placeholders and items awaiting confirmation

Nothing below was invented as a business fact, but each should be confirmed or replaced
when the business provides the real information.

| Item | Current state | Action needed |
| --- | --- | --- |
| TikTok handle | Flyers print “@s&nfragrance_world” / “sn_fragrance world”. `&` and spaces are invalid in TikTok URLs, so the site uses `@sn_fragrance_world` and `https://www.tiktok.com/@sn_fragrance_world`. | Confirm the real TikTok profile URL and update `siteConfig.social` and `index.html` `sameAs`. |
| Facebook page | No page URL on the flyers. Links to Facebook search for “S&N Fragrance World”. | Supply the real Facebook page URL and replace the fallback. |
| WhatsApp number | Uses `237652279222`, matching the first phone number on the flyers. | Confirm this is the WhatsApp ordering line. |
| Email address | None shown. The legacy placeholder `hello@your-domain.cm` and the `c.email` bug were removed. | Supply an email only if the business wants one published. |
| Catalogue notice wording | “Our perfume oils are named after the scent each one is matched to. S & N Fragrance World is not affiliated with the brands those names belong to.” | Business/legal to confirm wording. |
| Product descriptions, fragrance families, notes | Empty. Neutral fallback description used; family/notes blocks hidden until populated. | Business to supply per-fragrance copy and top/middle/base notes. |
| Collections and mood/occasion tags | Nine curated collections, all non-empty, editorial (ADR-014). | Business to confirm names, membership and which appear on Home. |
| Popularity ranking, featured flags, product tints | Provisional editorial values (`popularity`, `featured`, `tint` in `catalog.ts`). | Update from real sales data and preferred oil colours. |
| Anniversary 4 × 3 ml deal | Shown as an anniversary-only deal on `/offers` (5,000 FCFA) but 3 ml is not a catalogue size, so it has no cart rule and cannot be added to the cart online. | Confirm whether 3 ml should be orderable via WhatsApp only (current wording) or added to the catalogue permanently. |
| Testimonials | Empty array; Home shows a Google review invitation instead. | Supply real quotes with customer permission; add `{ quote, name, location? }` to `siteConfig.testimonials`. |
| About/founding story | Values-based narrative only; no founder names or dates. | Business to supply real founding story, founder names or milestones if desired. |
| Custom blends | Mentioned in copy and FAQ as available on request in 30 ml/50 ml via WhatsApp. | Confirm sizes/pricing wording; not a separate catalogue product. |
| FAQ answers | Nine answers restating flyer facts. | Business to review tone and specifics. |
| Pickup wording | “Pickup point only — we do not have a walk-in store” at Moki's Garage, Tue–Fri 9:00–4:00 PM. | Confirm hours and that no walk-in shopping is possible. |
| Delivery details | Saturdays only, 1,000 / 1,500 FCFA, transport agencies, disclaimer. | Confirm current fees and day; edit `siteConfig.delivery`. |
| Payment details | MTN & Orange numbers, names and merchant code as printed on flyers. | Confirm they are current; edit `siteConfig.payment`. |
| 50 ml price | 13,000 FCFA from 2026-12-01; earlier 10,000 retained as history. | Confirm the change took effect as announced. |
| Promotions | Anniversary bundles 12–20 Dec 2026 active; gift promo 1–12 Dec 2026 expired and hidden. | Add future promotions with dates in `promotions.ts`. |
| `index.html` static facts | Phone numbers, `sameAs`, price range “2,000–13,000 FCFA”, payment methods, locality/region are duplicated in JSON-LD. | Keep in sync with `siteConfig` when those change (or automate generation later). |

---

## 6. Copy and source-of-truth map

| Content type | Authoritative file | Also appears in |
| --- | --- | --- |
| Products, sizes, prices, multi-buy, audiences | `src/data/catalog.ts` | — |
| Collections | `src/data/collections.ts` | — |
| Promotions | `src/data/promotions.ts` | — |
| Contacts, socials, delivery, pickup, payment, facts, cautions, notice, testimonials, FAQ | `src/data/config.ts` | Static meta/JSON-LD in `index.html` (manual sync) |
| Images | `src/data/images.ts` + `public/images/**` | — |
| Page-specific editorial copy | `src/pages/**` | — |
| Structured data | `index.html` | Build replaces `__SITE_URL__` |
| Sitemap | Generated by `scripts/postbuild.mjs` from `catalog.ts` + static route list | — |

---

## 7. Rights and attribution

All photographs, flyers, labels, logo, business name, taglines and product names belong to
S & N Fragrance World. The site uses fragrance names solely to describe the scent each
perfume oil is matched to; it displays no third-party brand logos and includes the
catalogue disclaimer in the footer and on product pages. Fonts (Cormorant Garamond, Jost)
and icon sets (lucide-react) are used under their open-source licences.
