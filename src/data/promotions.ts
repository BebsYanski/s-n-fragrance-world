import { IMAGES } from './images'
import type { SizeMl } from './catalog'

/**
 * Promotions. A promotion is shown only between its start and expiry date
 * (inclusive); after expiry it disappears from the site automatically.
 * Edit or add entries here. Dates are YYYY-MM-DD in local time.
 */
export type Deal = {
  title: string
  /** Promotional price in FCFA. */
  price: number
  /** Original price in FCFA, if there is a true like-for-like one. */
  originalPrice: number | null
  /** One-line plain statement of the value. */
  valueNote: string
  /** If set, the cart applies this multi-buy automatically while the promotion runs. */
  cartRule: { ml: SizeMl; quantity: number; price: number } | null
}

export type Promotion = {
  id: string
  type: 'bundle' | 'limited' | 'seasonal' | 'anniversary' | 'gift'
  title: string
  kicker: string
  description: string
  startDate: string
  endDate: string
  image: string
  deals: Deal[]
  terms: string[]
  /** Show as the homepage featured promotion when active. Highest wins. */
  featuredRank: number
}

export const PROMOTIONS: Promotion[] = [
  {
    id: 'anniversary-bundles',
    type: 'anniversary',
    title: 'One-Year Anniversary Bundles',
    kicker: 'Celebrating 1 year',
    description:
      'Thank you for a wonderful first year. Fill your shelf with more of the scents you love, at our anniversary prices.',
    startDate: '2026-12-12',
    endDate: '2026-12-20',
    image: IMAGES.promoAnniversary,
    deals: [
      {
        title: '4 × 3ml bottles',
        price: 5000,
        originalPrice: null,
        valueNote: 'Anniversary-only size. Mix any fragrances.',
        cartRule: null,
      },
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
  },
  {
    id: 'anniversary-gift',
    type: 'gift',
    title: 'Anniversary Sales — An Extra Gift With Every Purchase',
    kicker: 'A thank-you to our clients',
    description:
      'As a way of giving back, every purchase comes with an extra gift — with special gifts for frequent buyers and big buyers.',
    startDate: '2026-12-01',
    endDate: '2026-12-12',
    image: IMAGES.story,
    deals: [
      {
        title: 'Extra gift',
        price: 0,
        originalPrice: null,
        valueNote: 'Included with every purchase during the sale.',
        cartRule: null,
      },
    ],
    terms: ['Valid 1 – 12 December 2026.', 'Gift selected by S & N Fragrance World.'],
    featuredRank: 1,
  },
]
