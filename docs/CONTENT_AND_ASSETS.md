# Content and Asset Provenance

This document records where every business fact, piece of copy and photograph on the site
came from, how the original material was processed, and which content is still provisional
or awaiting confirmation from S & N Fragrance World.

**Source material:** the 84 files supplied in the business's `Images/` folder (WhatsApp
photos, product label photos, price-list and promotion flyers), the Google review link
provided by the owner (`https://g.page/r/CdPXeaIeL9g_EBM/review`), and — added 27–28
December 2026 — the three wholesale/reseller files in
[`assets/source-images/whole sale/`](../assets/source-images/whole%20sale/):

- `WhatsApp Image 2026-12-27 at 13.43.2.jpeg` — “Wholesaler Price list Perfume Oil” flyer.
- `WhatsApp Image 2026-12-27 at 13.43.29.jpeg` — “Oil Perfume Starter Kit” flyer.
- `Starter Kit.pdf` — two handwritten pages (created 3 June 2026) with buying/selling
  prices per bottle and package profit working.

And — added 30 December 2026 — the founder/team material in
[`assets/management/`](../assets/management/):

- `about-founder.md` — founder writeup for Melvis Yome Orenge Sakwe (founding date
  12 December 2025, University of Buea LL.M, “over 5,000 ml” oils sold and “more than 300
  clients” served).
- `about-partner.md` — business partner writeup (role, finance/planning focus; no name
  inside the text).
- `Melvis_Sakwe_Yome-founder.jpeg` — founder portrait (source for
  `public/images/founders/melvis-sakwe.webp`).
- `Bebongnchu_Yannick_Nkwetta-Business_partner.jpg` — partner portrait and the source of
  the display name `Bebongnchu Yannick Nkwetta` (matches the retail Orange Money account
  name “Yannick Bebongnchu” in payment config).

And — added 30 December 2026, with permission to use the reviews on the site — the Google
review and founder video material in [`assets/reviews/`](../assets/reviews/) and
[`assets/video with founder.mp4`](../assets/video%20with%20founder.mp4):

- 15 Google review screenshots (`photo_*_2026-12-30_15-08-55.jpg` and
  `photo_*_2026-12-30_15-09-01.jpg`) showing the listing at **4.9 ★ from 26 reviews** and
  individual reviews with owner replies.
- `video_2026-12-30_15-07-53.mp4` — 95-second vertical screen recording of the Google
  review list (590×1280, no audio, ≈ 12 MB).
- `assets/video with founder.mp4` — 10-second vertical clip (720×1248, with audio,
  ≈ 2.7 MB) of a woman at an event; not embedded on the site pending confirmation.

The review text displayed on Home was transcribed verbatim from the screenshots (see
§1.2). The raw screenshots and videos are archive-only and are **not** copied to
`public/` or deployed. Keep this archive in mind when choosing future media: the review
screen recording shows the owner's Reply/Edit/Delete controls and phone status bar, and
the founder clip has no S&N context or confirmed caption.

The source files are archived in [`assets/source-images/`](../assets/source-images/)
(87 files, ≈ 23 MB: 84 original photos/flyers + 2 wholesale flyer images + the 233 KB
handwritten PDF). The supplied 7.4 MB handwritten PDF was recompressed with Ghostscript to
233 KB (scan images resampled to 30 ppi and JPEG-encoded; legibility preserved) so it could
be committed within GitHub's upload limits; its content is unchanged. None of the
source archive is part of the deployed site.

---

## 1. Business facts transcribed from business material

| Fact | Value used on the site | Where used | Source material |
| --- | --- | --- | --- |
| Business name | S & N Fragrance World (short “S&N”) | Everywhere | Flyers, labels |
| Taglines | “Creating Memories That Last”; “A brand you can trust”; “Where Every Scent Tells a Story.” | Logo/footer/meta | Flyers, labels |
| Business model | Online-only boutique based in Buea, Cameroon; no walk-in store | Home, About, Contact, footer, JSON-LD | Owner instruction + delivery flyer pickup terms |
| Founding date | 12 December 2025 | About (`Our story`, stats), JSON-LD `foundingDate` | Founder writeup (`assets/management/about-founder.md`) |
| Founder | Melvis Yome Orenge Sakwe; LL.M graduate, University of Buea; from the South-West Region, based in Buea | About `#team`, Home founders teaser, JSON-LD founder/member | Founder writeup and portrait |
| Business partner | Bebongnchu Yannick Nkwetta; Business & Finance Partner (financial management, planning, growth) | About `#team`, Home founders teaser, JSON-LD member | Partner writeup and portrait filename; name matches Orange Money account name |
| Founder milestones | Over 5,000 ml of perfume oils sold; more than 300 clients served, as stated in the supplied December 2026 writeup | About `#team` stats and bio | Founder writeup (figures quoted as supplied; see §5) |
| Product nature | 100% undiluted oil perfume, bottled in Cameroon, long-lasting fragrance, premium quality at great value | Home, About, product detail | Labels and flyers |
| Product cautions | For external use only; avoid contact with eyes; keep away from heat and flames | Product detail | Product labels |
| Phone numbers | `652 279 222`, `680 244 748`, `694 695 314` | Footer, Contact, Wholesale, JSON-LD (`+237…`), noscript | Flyers; `694 695 314` is printed on the December 2026 wholesale flyer |
| WhatsApp ordering line | `+237 652 279 222` (`237652279222`) | All order/chat links | First phone number on flyers; owner confirmed the line is used for WhatsApp (to be re-confirmed if numbers change) |
| Location | Buea, Cameroon | Header, footer, Contact, JSON-LD | Flyers |
| TikTok | `@sn_fragrance_world` → `https://www.tiktok.com/@sn_fragrance_world` | Footer, Contact, JSON-LD `sameAs` | Flyers print “@s&nfragrance_world” / “sn_fragrance world”; normalised to a valid URL handle (see §5) |
| Facebook | “S&N Fragrance World” with a Facebook search URL fallback | Footer, Contact | Flyer shows a Facebook icon/name but no usable URL (see §5) |
| Google review link | `https://g.page/r/CdPXeaIeL9g_EBM/review` | Home reviews, Contact, footer, sent state, JSON-LD `sameAs` | Link supplied by the owner |
| Google review summary | 4.9 from 26 reviews, captured 30 Dec 2026; public listing `https://maps.google.com/?cid=4600478827980380115` | Home reviews summary and “Leave a Google review” CTA | Supplied Google review screenshots (`assets/reviews/`); permission to use reviews granted 30 Dec 2026 |
| Real Google reviews (9 shown) | Verbatim quotes, names and ratings from the supplied screenshots (seven 5★ and two 4★) | Home `#reviews` testimonial grid | `assets/reviews/photo_*` — do not edit wording or ratings |
| Sizes | 6, 10, 15, 20, 30, 50 ml | Shop, product detail, sizes page | Price-list flyer / labels |
| Single-bottle prices | 6 ml 2,000; 10 ml 3,000; 15 ml 4,000; 20 ml 5,000; 30 ml 8,000; 50 ml 13,000 FCFA (from 1 Dec 2026; 10,000 before) | Everywhere | Price-list flyer + 50 ml price-change flyer effective 2026-12-01 |
| Standing multi-buy offers | 3 × 6 ml 5,000; 4 × 10 ml 10,000; 3 × 20 ml 13,000; 2 × 30 ml 14,000 FCFA (mixable same-size bottles) | Product hints, drawer, sizes page, offers, messages | Price-list flyer |
| Catalogue | 26 fragrances with audiences — 11 For Her, 11 For Him, 4 Unisex (see SRS Appendix B) | Shop, sitemap, etc. | Price-list flyer |
| Custom blends | Available on request in 30 ml and 50 ml; dedicated request form and WhatsApp hand-off | `/custom-blends`, Home teaser, About, Shop, Sizes, FAQ, Contact, footer | Business flyers / note |
| Website visitor offer (`SNWEB5`) | **Proposed campaign pending business confirmation:** 5% off the retail perfume-oil subtotal after multi-buy savings, 1 Dec 2026 – 28 Feb 2027; excludes delivery, wholesale, starter kits and custom blends | Offer bar, `/offers#website-offer`, drawer, mobile order bar, order review, WhatsApp order message | New proposed campaign (not supplied by the business) — edit `src/data/discounts.ts` |
| Anniversary promotion | “One-Year Anniversary Bundles”, 12–20 Dec 2026: 4 × 3 ml for 5,000 FCFA (anniversary-only size), 5 × 10 ml for 10,000 FCFA (normally 4 for 10,000) | Offers, Home band, header bar, cart rule | Anniversary flyer `WhatsApp Image 2026-12-11 at 9.02.20 AM.jpeg` (duplicate `IMG-20261211-WA0016.jpg`) |
| Earlier anniversary gift promo | 1–12 Dec 2026: extra gift with every purchase, special gifts for frequent and big buyers | Not shown (expired; retained in data) | Earlier anniversary flyer / PSA |
| Delivery | Saturdays only; within Buea 1,000 FCFA; out of town (anywhere in Cameroon) 1,500 FCFA via recognised transport agencies; delivery period confirmed on WhatsApp; S & N not liable for alternative customer-requested methods | Contact `#delivery`, FAQ, `/order`, messages | Delivery flyer |
| Pickup point | Moki's Garage, Buea; Tuesday–Friday, 9:00 AM–4:00 PM; **pickup point only — no walk-in store** | Contact `#delivery`, FAQ, `/order`, messages | Delivery flyer + owner instruction |
| MTN Mobile Money | 683 315 497, Sakwe Melvis; merchant code `*126*4*802390*amount#` | Contact `#payment`, `/order` sidebar, FAQ | Payment section of flyers |
| Orange Money | 692 358 645, Yannick Bebongnchu | Contact `#payment`, `/order` sidebar, FAQ | Payment section of flyers |
| Payment timing | Pay after order confirmation; forward a screenshot of payment on WhatsApp | Contact, `/order`, FAQ, messages | Business process stated on flyers / owner |
| Availability rule | Sending the order does not confirm it; S & N checks and confirms availability on WhatsApp before payment | `/order`, FAQ, message | Business process |
| Catalogue disclaimer | “Our perfume oils are named after the scent each one is matched to. S & N Fragrance World is not affiliated with the brands those names belong to.” | Footer, product detail | Drafted to reflect how the oils are named (to be confirmed by the business) |
| Wholesale price list | Minimum order with bottles: 3 ml × 12 = 6,000 FCFA; 6 ml × 12 = 18,000 FCFA; 10 ml × 10 = 20,000 FCFA; 15 ml × 6 = 18,000 FCFA. “Without Bottles: Nozzle Bottles Are Available 100mls and 50mls”; oil-only orders/pricing are not printed and go through WhatsApp. Delivery nationwide from Buea. | Wholesale page, FAQ | “Wholesaler Price list Perfume Oil” flyer (`WhatsApp Image 2026-12-27 at 13.43.2.jpeg`) |
| Reseller starter kits | **Bronze Package** 50,000 FCFA (Starter Pack): 6 × 3 ml, 10 × 6 ml, 8 × 10 ml, 4 × 15 ml, 2 × 30 ml, a pack of packaging plastic. **Silver Package** 75,000 FCFA (Standard): 6 × 3 ml, 10 × 6 ml, 10 × 10 ml, 6 × 15 ml, 4 × 30 ml, 2 × 50 ml, zero consultation fee, packaging etc. **Gold Package** 100,000 FCFA (Pro): 10 × 3 ml, 12 × 6 ml, 12 × 10 ml, 8 × 15 ml, 4 × 30 ml, 4 × 50 ml, zero consultation fee, packaging etc. | Wholesale page, Home teaser, FAQ | “Oil Perfume Starter Kit” flyer (`WhatsApp Image 2026-12-27 at 13.43.29.jpeg`) |
| Suggested reseller prices | Buying / suggested selling price per bottle: 3 ml 500 / 1,000; 6 ml 800 / 2,000; 10 ml 1,500 / 3,000; 15 ml 3,000 / 5,000; 30 ml 6,000 / 8,000; 50 ml 8,000 / 10,000 FCFA. | Wholesale resale table and computed resale/margin values | Handwritten “Starter Kit” plan (`Starter Kit.pdf`) |
| Wholesale Mobile Money accounts | MTN (MOMO) `652 279 222` — Moses Tumbu; Orange (OM) `699 466 539` — Manebo Daniel. Printed only on the starter-kit flyer; different from the retail accounts on `/contact#payment`. | Wholesale payment section | Starter-kit flyer |
| Wholesale delivery | “Delivery Nationwide” from Buea. No wholesale delivery fee or timing is printed; the site says timing and cost are confirmed on WhatsApp. | Wholesale page | Wholesale price-list and starter-kit flyers |

### 1.1 Wholesale source discrepancy (flyer vs handwritten plan)

The December 2026 starter-kit flyer and the June 2026 handwritten plan do not agree on
every quantity or total:

| Package | Flyer (27 Dec 2026) | Handwritten plan (3 Jun 2026) |
| --- | --- | --- |
| Bronze — 50,000 FCFA | 6 × 3 ml, 10 × 6 ml, 8 × 10 ml, 4 × 15 ml, 2 × 30 ml + packaging plastic | Same bottle counts; “No packaging”; buying 47,000; selling value 86,000; profit 36,000 FCFA |
| Silver — 75,000 FCFA | 6 × 3 ml, 10 × 6 ml, 10 × 10 ml, 6 × 15 ml, 4 × 30 ml, 2 × 50 ml | 6 × 3 ml, 16 × 6 ml, 8 × 10 ml, 4 × 30 ml, 7 × 15 ml; buying 72,800 (75,000 crossed out); selling value 129,000; profit 54,000 FCFA |
| Gold — 100,000 FCFA | 10 × 3 ml, 12 × 6 ml, 12 × 10 ml, 8 × 15 ml, 4 × 30 ml, 4 × 50 ml | 10 × 3 ml, 12 × 6 ml, 15 × 10 ml, 10 × 15 ml, 2 × 30 ml, 2 × 50 ml; buying 95,100; selling value 165,000; profit 69,900 FCFA |

The site treats the **newer flyer as authoritative** for current package contents and
package prices, and uses the **handwritten plan only for the suggested selling price per
bottle size**. Applying those suggested prices to the flyer contents gives:

| Package | Suggested resale value | Projected margin (before delivery/other costs) |
| --- | --- | --- |
| Bronze | 86,000 FCFA | 36,000 FCFA |
| Silver | 138,000 FCFA | 63,000 FCFA |
| Gold | 182,000 FCFA | 82,000 FCFA |

The flyer’s Silver and Gold contents differ from the older plan, so the plan’s stated
Silver/Gold resale and profit figures (which match the older quantities) are **not**
displayed. The Wholesale page labels these values “Suggested resale value” and “Projected
margin”, states that they use the plan’s suggested prices and the flyer bottle counts
before delivery and other costs, and asks visitors to confirm current pack contents,
prices and availability on WhatsApp. The business should confirm the final quantities and
figures (see §5).

The retail and wholesale payment details also differ by source: retail orders use the
accounts on `/contact#payment` (`683 315 497` MTN / `692 358 645` Orange), while the
starter-kit flyer prints `652 279 222` (MTN, Moses Tumbu) and `699 466 539` (Orange,
Manebo Daniel). Each set is shown only in its own context, and the Wholesale page links
retail buyers to the Contact page payment details. The third contact phone number
`694 695 314`, printed on the wholesale flyer next to `652 279 222`, was added to the
Contact/footer phone list and JSON-LD; WhatsApp order/chat links still use
`237652279222`.

### 1.2 Founder and team writeups

The founder and partner copy on `/about#team` and the Home founders teaser is transcribed
from `assets/management/about-founder.md` and `assets/management/about-partner.md` with
light typographic normalisation only (straight/curly quotes and `&` rendering); no names,
dates, milestones or claims were added. The founder is shown as **Melvis Yome Orenge
Sakwe**, role **Founder**, with the supplied milestones (`12 Dec 2025`, `Over 5,000 ml`,
`More than 300`). The partner writeup does not state a name in its body, so the display
name **Bebongnchu Yannick Nkwetta** is taken from the supplied portrait filename
`Bebongnchu_Yannick_Nkwetta-Business_partner.jpg` (consistent with the Orange Money
account name “Yannick Bebongnchu” already printed on the flyers) and the role **Business
& Finance Partner** is derived from the writeup and filename. The founder’s LL.M and
University of Buea detail is included in JSON-LD `alumniOf`.

**Portrait processing (30 Dec 2026):** both supplied portraits are stored under
`assets/management/` and deployed as optimised WebP crops under
`public/images/founders/` (900×1125 founder, 800×1000 partner, 4:5). The founder photo
was cropped tightly to remove the surrounding/watermark edges and resized. The partner
photo (a mirror selfie showing the partner alongside another person and a phone) was
cropped to a 4:5 portrait of the partner alone, upscaled, given a warm monochrome/grade,
contrast, sharpening and a soft vignette using local Pillow/NumPy retouching. **No
generative AI editing or synthetic imagery was used** (an AI portrait attempt was not
used because image generation was unavailable).

---

## 2. What was added editorially (not in the source material)

The following were written for the website to make it usable and professional. They do not
introduce facts about the business and should be reviewed by the owner.

| Content | Location | Note |
| --- | --- | --- |
| About page narrative (“Our story”, “Our philosophy”, “Our commitment to you”, “Our approach to fragrance”, “Our vision”) and Home founders teaser copy | `src/pages/AboutUs.tsx`, `src/pages/home/FoundersTeaser.tsx` | Founding date and founder figures come from the supplied writeup; the remaining narrative paraphrases the brand's values, product nature, ordering process and delivery terms from the flyers without inventing awards or other claims. |
| Home section copy (hero, welcome, why choose, story, CTA) | `src/pages/home/*.tsx` | Marketing paraphrases of the same facts. |
| FAQ answers (12 items) | `src/data/config.ts` | Each answer restates facts from flyers/config (sizes, ordering, delivery, pickup, confirmation, payment, custom blends, choosing a fragrance, reviews, website visitor offers, plus wholesale/starter kits and oil without bottles). |
| Custom-blend request page copy and WhatsApp message template | `src/pages/CustomBlends.tsx`, `src/lib/customBlend.ts`, `src/pages/home/CustomBlendsTeaser.tsx` | Guided fields and confirmation language paraphrase the documented 30 ml/50 ml on-request process; no blend price or capability is promised. |
| Wholesale page and Home teaser copy | `src/pages/Wholesale.tsx`, `src/pages/home/WholesaleTeaser.tsx`, `src/data/wholesale.ts` | Paraphrases the wholesale price list, starter-kit flyer and handwritten resale plan; suggested resale values and projected margins are computed from the transcribed data and labelled with a confirmation caveat. |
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
| `images/promo-anniversary.webp` | 1000×1094 | `WhatsApp Image 2026-12-11 at 9.02.20 AM.jpeg` (identical copy: `IMG-20261211-WA0016.jpg`) | Anniversary promotion flyer (Home band, Offers; expired and hidden since 21 Dec 2026) |
| `images/wholesale/price-list.webp` | 864×1080 | `whole sale/WhatsApp Image 2026-12-27 at 13.43.2.jpeg` | Wholesale page price-list section |
| `images/wholesale/starter-kit.webp` | 906×1280 | `whole sale/WhatsApp Image 2026-12-27 at 13.43.29.jpeg` | Wholesale page hero; Home wholesale teaser |
| `images/founders/melvis-sakwe.webp` | 900×1125 | `../management/Melvis_Sakwe_Yome-founder.jpeg` | About `#team` founder portrait; Home founders teaser; JSON-LD |
| `images/founders/yannick-bebongnchu.webp` | 800×1000 | `../management/Bebongnchu_Yannick_Nkwetta-Business_partner.jpg` | About `#team` partner portrait; Home founders teaser; JSON-LD |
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

**Totals:** 40 WebP files, ≈ 3.3 MB on disk (hero is the largest at ≈ 373 KB; the two
wholesale flyers are 163 KB and 53 KB; the founder/partner portraits are 72 KB and 47 KB).
The 36 original curated WebPs were matched back to their source original with a perceptual
cosine-similarity check (all matches scored 1.000; script used during migration, kept
outside the repository). The two wholesale flyers are direct WebP conversions of the
supplied images at their original dimensions. The founder/partner WebPs were cropped and
retouched from `assets/management/` as described in §1.2.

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

- **40 WebP images are deployed** (36 curated source photos + 2 wholesale flyer images +
  2 founder/partner portraits). The 87 files in `assets/source-images/` are not deployed;
  the two founder/partner originals live in `assets/management/` and are also not served
  directly. The rest are product/duplicate shots, flyer text images (information sources),
  the handwritten `Starter Kit.pdf` (information source only), or lower-quality variants
  that did not add value. Keeping originals out of `public/` keeps the deploy small and
  avoids exposing unused or metadata-bearing files.
- **Wholesale flyers (added 28 Dec 2026):** both December 2026 wholesale images are used
  as page art on `/wholesale` and the starter-kit flyer also appears in the Home wholesale
  teaser. `Starter Kit.pdf` is archived (recompressed as noted above) and transcribed but
  not displayed on the site.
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
  photos not selected for the site. All 87 files remain in `assets/source-images/`
  (84 from the original `Images/` folder plus the 3 files in `whole sale/`).
- **Processing:** originals were resized to the widths shown above (preserving aspect
  ratio), converted to WebP at quality settings giving small files, with EXIF/WhatsApp
  metadata removed. No generative editing or AI-created imagery was used; the only
  retouching is the crop and tone/contrast grade applied to the supplied partner portrait
  (§1.2).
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
| Anniversary 4 × 3 ml deal | Archived in the expired anniversary promotion (12–20 Dec 2026, hidden since 21 Dec 2026); 5,000 FCFA was an anniversary-only deal and 3 ml is not a catalogue size, so it has no cart rule. | Confirm whether 3 ml should be orderable via WhatsApp only or added to the catalogue permanently. |
| Testimonials | Nine real Google reviews transcribed verbatim from the supplied screenshots (with permission), plus the 4.9 / 26-review summary and a link to the Google Maps listing. | Refresh `siteConfig.googleReviews` (rating, count, `capturedOn`, listing URL) and `siteConfig.testimonials` as new reviews are supplied; update the `testimonials.test.ts` expectations if the count changes. |
| Review screenshots and review video | 15 screenshots and a 95-second vertical recording are in `assets/reviews/` as source archive only; not embedded on the site (raw UI shows owner controls/status bar and the video is heavy). | Not required for the site; keep as provenance. |
| Founder clip | `assets/video with founder.mp4` is a 10-second vertical clip with audio showing a woman at an event with other identifiable attendees; not embedded. | Confirm it is the founder, that the footage and attendees are cleared, and whether she wants it on `/about#team`; if yes, add a muted/click-to-play clip with a factual caption or record a short spoken intro. |
| Partner name and role | Display name `Bebongnchu Yannick Nkwetta` comes from the supplied portrait filename (matches “Yannick Bebongnchu” in Orange Money config); role `Business & Finance Partner` is derived from the writeup/filename. | Confirm the full name spelling/order and preferred public role title. |
| Founder milestones and wording | “Over 5,000 ml” and “more than 300 clients” in the supplied writeup are dated around one year after the 12 December 2025 launch; quoted as supplied. | Confirm the figures and the “In just one year” wording are current and approved for publication. |
| Custom blends | Dedicated `/custom-blends` request page (30 ml/50 ml, guided fields, live WhatsApp preview); also linked from Home/About/Shop/FAQ. | Confirm sizes, fields and wording; no blend price is quoted. |
| Website visitor offer | Proposed `SNWEB5` campaign (5% off, 1 Dec 2026 – 28 Feb 2027) is active in configuration on 30 Dec 2026, pending business approval. | Confirm code, percentage, dates and exclusions or disable/remove it in `src/data/discounts.ts`. |
| FAQ answers | Twelve answers restating flyer facts (including custom blends, website visitor offers, wholesale/starter kits and oil without bottles). | Business to review tone and specifics. |
| Pickup wording | “Pickup point only — we do not have a walk-in store” at Moki's Garage, Tue–Fri 9:00–4:00 PM. | Confirm hours and that no walk-in shopping is possible. |
| Delivery details | Saturdays only, 1,000 / 1,500 FCFA, transport agencies, disclaimer. | Confirm current fees and day; edit `siteConfig.delivery`. |
| Payment details | MTN & Orange numbers, names and merchant code as printed on flyers. | Confirm they are current; edit `siteConfig.payment`. |
| 50 ml price | 13,000 FCFA from 2026-12-01; earlier 10,000 retained as history. | Confirm the change took effect as announced. |
| Promotions | Both supplied promotions expired and hidden automatically: anniversary bundles 12–20 Dec 2026, gift promo 1–12 Dec 2026. As of 28 Dec 2026 no limited-time promotion is active; standing multi-buy offers remain. | Add future promotions with dates in `promotions.ts`. |
| `index.html` static facts | Phone numbers (`652 279 222`, `680 244 748`, `694 695 314`), `sameAs`, price range “2,000–13,000 FCFA”, payment methods, locality/region are duplicated in JSON-LD. | Keep in sync with `siteConfig` when those change (or automate generation later). |
| Wholesale starter-kit contents and prices | Wholesale page uses the December 2026 flyer contents/prices (Bronze 50,000; Silver 75,000; Gold 100,000) and computes suggested resale values from the plan’s suggested selling prices. The June 2026 handwritten plan has different Silver/Gold quantities and older stated profit totals (see §1.1). | Confirm final Silver/Gold package contents, prices, buying costs and profit figures; update `src/data/wholesale.ts` and `wholesale.test.ts`. |
| Wholesale resale prices | Buying and suggested selling prices per bottle from the handwritten plan are shown as a guide; projected margins are before delivery and other costs. | Confirm current suggested resale prices and whether margins should be displayed. |
| Wholesale payment accounts | Starter-kit flyer prints MTN `652 279 222` (Moses Tumbu) and Orange `699 466 539` (Manebo Daniel), separate from retail accounts on Contact. | Confirm these are the correct accounts for wholesale/starter-kit payments and that publishing them is intended. |
| Wholesale contact number | `694 695 314` from the wholesale flyer added to Contact/footer phone links and JSON-LD; WhatsApp links still use `237652279222`. | Confirm the number is active and whether it should be a WhatsApp ordering line. |
| Wholesale delivery | Flyers state “Delivery Nationwide” from Buea but no fee or timing; page says wholesale delivery timing and cost are confirmed on WhatsApp. | Confirm wholesale delivery fees/timing if fixed rates should be published. |
| Wholesale no-bottle orders | Flyer says “Without Bottles: Nozzle Bottles Are Available 100mls and 50mls”; page invites visitors to ask on WhatsApp, without prices. | Confirm oil-only minimum quantities/prices and whether 100 ml/50 ml nozzle bottles are sold separately. |

---

## 6. Copy and source-of-truth map

| Content type | Authoritative file | Also appears in |
| --- | --- | --- |
| Products, sizes, prices, multi-buy, audiences | `src/data/catalog.ts` | — |
| Collections | `src/data/collections.ts` | — |
| Promotions | `src/data/promotions.ts` | — |
| Contacts, socials, review link, Google review summary, delivery, pickup, payment, facts, cautions, notice, testimonials, FAQ | `src/data/config.ts` | Static meta/JSON-LD in `index.html` (manual sync) |
| Wholesale price list, starter kits, suggested resale prices, wholesale payments | `src/data/wholesale.ts` | — |
| Images | `src/data/images.ts` + `public/images/**` | — |
| Page-specific editorial copy | `src/pages/**` | — |
| Founder and partner profiles, roles, stats, portraits | `src/data/founders.ts` (paths via `src/data/images.ts`) | About `#team`, Home founders teaser, JSON-LD `founder`/`member` in `index.html` |
| Structured data | `index.html` | Build replaces `__SITE_URL__` |
| Sitemap | Generated by `scripts/postbuild.mjs` from `catalog.ts` + static route list | — |

---

## 7. Rights and attribution

All photographs, flyers, labels, logo, business name, taglines and product names belong to
S & N Fragrance World. The site uses fragrance names solely to describe the scent each
perfume oil is matched to; it displays no third-party brand logos and includes the
catalogue disclaimer in the footer and on product pages. Fonts (Cormorant Garamond, Jost)
and icon sets (lucide-react) are used under their open-source licences.
