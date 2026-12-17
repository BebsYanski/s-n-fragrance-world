/**
 * S & N Fragrance World — product catalogue.
 *
 * This file is the single source of truth for every fragrance, bottle size and
 * price shown on the site. It is intentionally pure data with no imports so
 * that both the app and the build scripts (sitemap generation) can read it.
 *
 * Sources:
 *  - Fragrance names, audiences and prices: the S & N perfume-oil price list.
 *  - Sizes and multi-buy offers: the same price list.
 *  - Collection tags: editorial merchandising aids (see docs/CONTENT_AND_ASSETS.md).
 *    They are browsing categories, not stock claims.
 *
 * Product photographs live in `src/data/images.ts` (keyed by product id).
 * Fragrances without a photograph yet show the illustrated bottle.
 */

export type Audience = 'women' | 'men' | 'unisex'

export type SizeMl = 6 | 10 | 15 | 20 | 30 | 50

export type SizeOption = {
  ml: SizeMl
  /** Price in FCFA. `from` lets a price change take effect on a date (YYYY-MM-DD). */
  prices: { from: string; price: number }[]
  /** Relative bottle height, used by the visual size selectors. */
  scale: number
  hint: string
}

/** Sizes and prices — edit here and every page updates. */
export const SIZES: SizeOption[] = [
  { ml: 6, prices: [{ from: '2000-01-01', price: 2000 }], scale: 0.52, hint: 'Discover a scent' },
  { ml: 10, prices: [{ from: '2000-01-01', price: 3000 }], scale: 0.6, hint: 'Carry it with you' },
  { ml: 15, prices: [{ from: '2000-01-01', price: 4000 }], scale: 0.68, hint: 'A little more to enjoy' },
  { ml: 20, prices: [{ from: '2000-01-01', price: 5000 }], scale: 0.76, hint: 'Everyday favourite' },
  { ml: 30, prices: [{ from: '2000-01-01', price: 8000 }], scale: 0.87, hint: 'Your signature' },
  {
    ml: 50,
    prices: [
      { from: '2000-01-01', price: 10000 },
      // Announced price change: 50ml bottles from 1 December 2026 (PSA flyer).
      { from: '2026-12-01', price: 13000 },
    ],
    scale: 1,
    hint: 'Best for daily wear',
  },
]

/**
 * Standing multi-buy prices from the price list.
 * Bottles of the same size can be mixed across fragrances; the cart applies
 * the cheapest combination automatically.
 */
export const MULTI_BUY: { ml: SizeMl; quantity: number; price: number }[] = [
  { ml: 6, quantity: 3, price: 5000 },
  { ml: 10, quantity: 4, price: 10000 },
  { ml: 20, quantity: 3, price: 13000 },
  { ml: 30, quantity: 2, price: 14000 },
]

export const AUDIENCES: { id: Audience; label: string; short: string; description: string }[] = [
  {
    id: 'women',
    label: "Women's Fragrances",
    short: 'For Her',
    description: 'Soft florals to sweet gourmands — fragrance that feels like her.',
  },
  {
    id: 'men',
    label: "Men's Fragrances",
    short: 'For Him',
    description: 'Woods, spice and quiet confidence — scents for the way he carries himself.',
  },
  {
    id: 'unisex',
    label: 'Unisex Fragrances',
    short: 'Unisex',
    description: 'Scents that belong to whoever wears them best.',
  },
]

export type Product = {
  id: string
  name: string
  audience: Audience
  /** Fragrance family, e.g. "Floral", "Woody". null until supplied by the business. */
  family: string | null
  /** Short description. Empty falls back to neutral copy (see `describe`). */
  description: string
  /** Real notes left empty until the business supplies them. */
  notes: { top: string[]; middle: string[]; base: string[] }
  /** Sizes this fragrance is stocked in. Edit per product. */
  sizes: SizeMl[]
  /** Merchandising collection ids (see src/data/collections.ts). */
  collections: string[]
  featured: boolean
  /** Lower = more popular. Update from real sales. */
  popularity: number
  /** Oil colour for the illustrated bottle fallback. */
  tint: string
}

const ALL_SIZES: SizeMl[] = [6, 10, 15, 20, 30, 50]
const blankNotes = () => ({ top: [], middle: [], base: [] })

const p = (
  id: string,
  name: string,
  audience: Audience,
  popularity: number,
  tint: string,
  collections: string[],
  extra: Partial<Product> = {},
): Product => ({
  id,
  name,
  audience,
  family: null,
  description: '',
  notes: blankNotes(),
  sizes: ALL_SIZES,
  featured: false,
  popularity,
  tint,
  collections: [audience === 'women' ? 'for-her' : audience === 'men' ? 'for-him' : 'unisex', ...collections],
  ...extra,
})

export const PRODUCTS: Product[] = [
  // ── For Her — from the price list ────────────────────────────────────────
  p('eden-juicy-apple', 'Eden Juicy Apple', 'women', 9, '#e9c98a', ['fresh-clean', 'everyday', 'gifts']),
  p('pink-chiffon', 'Pink Chiffon', 'women', 1, '#efc6b8', ['sweet-sensual', 'everyday', 'gifts'], { featured: true }),
  p('now-women', 'Now Women', 'women', 14, '#ead3a5', ['sweet-sensual', 'everyday', 'gifts']),
  p('vs-sugar-baby', 'Victoria Secret Sugar Baby', 'women', 6, '#f0c9b2', ['sweet-sensual', 'everyday', 'gifts'], {
    featured: true,
  }),
  p('vs-pure-seduction', 'Victoria Secret Pure Seduction', 'women', 7, '#e6b9a8', [
    'sweet-sensual',
    'everyday',
    'gifts',
  ]),
  p('212-vip-women', '212 VIP Women', 'women', 10, '#e8cf9a', ['sweet-sensual', 'special-occasions', 'gifts']),
  p('yara-candy', 'Yara Candy', 'women', 4, '#f1c3c0', ['sweet-sensual', 'everyday', 'gifts'], { featured: true }),
  p('yum-bougie-marshmallow', 'Yum Bougie Marshmallow', 'women', 12, '#f3dcc4', ['sweet-sensual', 'gifts']),
  p('lady-million', 'Lady Million', 'women', 11, '#e2b973', ['sweet-sensual', 'special-occasions', 'gifts']),
  p('baccarat-rouge', 'Baccarat Rouge', 'women', 2, '#d99a6c', ['bold-intense', 'special-occasions', 'gifts'], {
    featured: true,
  }),
  p('musk-tahara', 'Musk Tahara', 'women', 13, '#f3ebe0', ['fresh-clean', 'everyday', 'gifts']),

  // ── For Him — from the price list ────────────────────────────────────────
  p('212-vip-men', '212 Vip Men', 'men', 8, '#d8b67a', ['fresh-clean', 'everyday', 'gifts']),
  p('9pm-rebel', '9PM Rebel', 'men', 15, '#c98e4c', ['sweet-sensual', 'bold-intense', 'special-occasions', 'gifts']),
  p(
    'creed-aventus',
    'Creed Aventus',
    'men',
    3,
    '#d6b277',
    ['fresh-clean', 'bold-intense', 'special-occasions', 'gifts'],
    {
      featured: true,
    },
  ),
  p('hypnotic-poison', 'Hypnotic Poison By Dior', 'men', 16, '#b9703f', [
    'sweet-sensual',
    'bold-intense',
    'special-occasions',
    'gifts',
  ]),
  p('gucci-rush-men', 'Gucci Rush Men', 'men', 17, '#c99a5a', ['bold-intense', 'special-occasions', 'gifts']),
  p('amouage-guidance-46', 'Amouage Guidance 46', 'men', 18, '#b77a3e', ['bold-intense', 'special-occasions', 'gifts']),
  p('nebras', 'Nebras', 'men', 19, '#c4823f', ['sweet-sensual', 'bold-intense', 'special-occasions', 'gifts']),
  p('hibiscus-mahajad', 'Hibiscus Mahajad', 'men', 20, '#b8613f', ['bold-intense', 'special-occasions', 'gifts']),
  p('club-de-nuit', 'Club de Nuit', 'men', 5, '#cfa465', ['bold-intense', 'special-occasions', 'gifts'], {
    featured: true,
  }),
  p('bleu-de-chanel', 'Bleu de Chanel', 'men', 21, '#d7c08f', ['fresh-clean', 'everyday', 'gifts']),
  p('jo-malone-nectar-honey', 'Jo Malone Nectar and Honey', 'men', 22, '#dcae5b', [
    'sweet-sensual',
    'everyday',
    'gifts',
  ]),

  // ── Unisex — from the price list ─────────────────────────────────────────
  p('oud-dove', 'Oud Dove', 'unisex', 23, '#a8622f', ['bold-intense', 'special-occasions', 'gifts'], {
    featured: true,
  }),
  p('chanel-no-5', 'Chanel No 5', 'unisex', 24, '#ecd9a6', ['special-occasions', 'gifts']),
  p('armani-my-way', 'Armani My Way', 'unisex', 25, '#ecd0b0', ['fresh-clean', 'everyday', 'gifts']),
  p('mad-about-you', 'Mad About You', 'unisex', 26, '#e7c39a', ['sweet-sensual', 'everyday', 'gifts']),
]

export const getProduct = (id: string | undefined) => PRODUCTS.find((x) => x.id === id)

export const audienceLabel = (a: Audience) => AUDIENCES.find((x) => x.id === a)?.short ?? a

export const audienceTitle = (a: Audience) => AUDIENCES.find((x) => x.id === a)?.label ?? a

/** Neutral copy used when a description has not been supplied yet. */
export const describe = (product: Product) => product.description || '100% undiluted perfume oil, bottled in Cameroon.'

export const relatedTo = (product: Product, count = 4) =>
  PRODUCTS.filter((x) => x.id !== product.id && x.audience === product.audience)
    .sort((a, b) => a.popularity - b.popularity)
    .slice(0, count)

/** Products in a collection id (audience ids `women` | `men` | `unisex` are also accepted). */
export const productsInCollection = (id: string) => {
  const audience: Audience | null = id === 'women' || id === 'men' || id === 'unisex' ? id : null
  return audience ? PRODUCTS.filter((p) => p.audience === audience) : PRODUCTS.filter((p) => p.collections.includes(id))
}
