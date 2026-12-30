/**
 * Image manifest.
 *
 * Every photograph on the site comes from the business's own WhatsApp photo
 * library (the original `Images/` folder). They were resized, stripped of
 * metadata and converted to WebP. Source originals are kept, out of the deploy
 * bundle, in `assets/source-images/`. See docs/CONTENT_AND_ASSETS.md for the
 * exact source-file mapping.
 *
 * Paths are resolved through `asset()` so the build works both at the domain
 * root and on a GitHub Pages project sub-path.
 */

const rawBase =
  typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

/** Resolve a file in `public/` against the configured Vite base path. */
export const asset = (path: string) => `${base}${path.replace(/^\/+/, '')}`

export const IMAGES = {
  hero: asset('images/hero.webp'),
  welcome: asset('images/welcome.webp'),
  story: asset('images/story.webp'),
  craft: asset('images/craft.webp'),
  aboutWide: asset('images/about-wide.webp'),
  promoAnniversary: asset('images/promo-anniversary.webp'),
  ogImage: asset('og-image.jpg'),

  founders: {
    melvis: asset('images/founders/melvis-sakwe.webp'),
    yannick: asset('images/founders/yannick-bebongnchu.webp'),
  },

  wholesale: {
    priceList: asset('images/wholesale/price-list.webp'),
    starterKit: asset('images/wholesale/starter-kit.webp'),
  },

  collections: {
    forHer: asset('images/collections/for-her.webp'),
    forHim: asset('images/collections/for-him.webp'),
    // Uses the two-roll-on photograph so the homepage does not repeat the hero image.
    unisex: asset('images/gallery/03.webp'),
    everyday: asset('images/collections/everyday.webp'),
    specialOccasions: asset('images/collections/special-occasions.webp'),
    gifts: asset('images/collections/gifts.webp'),
    freshClean: asset('images/collections/fresh-clean.webp'),
    sweetSensual: asset('images/collections/sweet-sensual.webp'),
    boldIntense: asset('images/collections/bold-intense.webp'),
  },

  products: {
    'pink-chiffon': asset('images/products/pink-chiffon.webp'),
    'baccarat-rouge': asset('images/products/baccarat-rouge.webp'),
    'eden-juicy-apple': asset('images/products/eden-juicy-apple.webp'),
    'yara-candy': asset('images/products/yara-candy.webp'),
    'yum-bougie-marshmallow': asset('images/products/yum-bougie-marshmallow.webp'),
    'lady-million': asset('images/products/lady-million.webp'),
    'now-women': asset('images/products/now-women.webp'),
    'armani-my-way': asset('images/products/armani-my-way.webp'),
    'oud-dove': asset('images/products/oud-dove.webp'),
    'mad-about-you': asset('images/products/mad-about-you.webp'),
    'creed-aventus': asset('images/products/creed-aventus.webp'),
    'bleu-de-chanel': asset('images/products/bleu-de-chanel.webp'),
    '9pm-rebel': asset('images/products/9pm-rebel.webp'),
    'club-de-nuit': asset('images/products/club-de-nuit.webp'),
    'amouage-guidance-46': asset('images/products/amouage-guidance-46.webp'),
    'hibiscus-mahajad': asset('images/products/hibiscus-mahajad.webp'),
  } as Record<string, string>,

  gallery: [
    {
      src: asset('images/gallery/01.webp'),
      alt: 'A row of S & N Fragrance World roll-on perfume oils on a mirrored stand beside pink roses',
    },
    {
      src: asset('images/gallery/02.webp'),
      alt: 'A hand holding an S & N roll-on perfume oil bottle with a blue label',
    },
    {
      src: asset('images/gallery/03.webp'),
      alt: 'Two 10ml S & N roll-on bottles with wooden caps held in one hand',
    },
    {
      src: asset('images/gallery/04.webp'),
      alt: 'An S & N Fragrance World gift bag holding four roll-on perfume oils beside a Dream Big card',
    },
    {
      src: asset('images/gallery/05.webp'),
      alt: 'Two 9PM Rebel 50ml S & N perfume oil bottles with gold caps held in hand',
    },
    {
      src: asset('images/gallery/06.webp'),
      alt: 'Two S & N roll-on perfume oils held above a mirrored tray and pink roses',
    },
  ],
} as const

/** Resolved photograph for a product, or null when the illustrated bottle should be shown. */
export const productImage = (productId: string): string | null => IMAGES.products[productId] ?? null
