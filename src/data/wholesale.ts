/**
 * S & N Fragrance World — wholesale and reseller programme.
 *
 * Sources (transcribed in docs/CONTENT_AND_ASSETS.md):
 *  - "Wholesaler Price list Perfume Oil" flyer
 *    (WhatsApp Image 2026-12-27 at 13.43.2.jpeg)
 *  - "Oil Perfume Starter Kit" flyer
 *    (WhatsApp Image 2026-12-27 at 13.43.29.jpeg)
 *  - Handwritten "Starter Kit — Buying price / Selling Price" plan
 *    (Starter Kit.pdf)
 *
 * The December 2026 flyer is authoritative for current starter-kit contents
 * and package prices. The handwritten plan supplies the suggested resale price
 * for each bottle size. Projected resale values and margins are calculated from
 * the flyer contents at those suggested resale prices.
 *
 * This file is pure data and helpers, with no imports.
 */

export type WholesaleSize = 3 | 6 | 10 | 15 | 30 | 50

export type WholesalePriceListRow = {
  ml: 3 | 6 | 10 | 15
  bottles: number
  price: number
}

/** Minimum wholesale order with bottles — from the wholesaler price list flyer. */
export const WHOLESALE_PRICE_LIST: WholesalePriceListRow[] = [
  { ml: 3, bottles: 12, price: 6000 },
  { ml: 6, bottles: 12, price: 18000 },
  { ml: 10, bottles: 10, price: 20000 },
  { ml: 15, bottles: 6, price: 18000 },
]

/** "Without Bottles" note printed on the wholesaler price list flyer. */
export const WHOLESALE_WITHOUT_BOTTLES =
  'Nozzle bottles are available in 100ml and 50ml. Message us on WhatsApp for oil-only orders and pricing.'

export type ResellerUnitPrice = {
  ml: WholesaleSize
  /** Buying price per bottle from the handwritten Starter Kit plan. */
  buying: number
  /** Suggested selling price per bottle from the handwritten Starter Kit plan. */
  selling: number
}

export const RESELLER_UNIT_PRICES: ResellerUnitPrice[] = [
  { ml: 3, buying: 500, selling: 1000 },
  { ml: 6, buying: 800, selling: 2000 },
  { ml: 10, buying: 1500, selling: 3000 },
  { ml: 15, buying: 3000, selling: 5000 },
  { ml: 30, buying: 6000, selling: 8000 },
  { ml: 50, buying: 8000, selling: 10000 },
]

export const suggestedSellingPrice = (ml: WholesaleSize) =>
  RESELLER_UNIT_PRICES.find((price) => price.ml === ml)?.selling ?? 0

export type StarterKitId = 'bronze' | 'silver' | 'gold'

export type StarterKit = {
  id: StarterKitId
  name: string
  tier: string
  price: number
  includes: { ml: WholesaleSize; quantity: number }[]
  extras: string[]
}

/** Current starter-kit packages, contents and prices from the December 2026 flyer. */
export const STARTER_KITS: StarterKit[] = [
  {
    id: 'bronze',
    name: 'Bronze Package',
    tier: 'Starter Pack',
    price: 50000,
    includes: [
      { ml: 3, quantity: 6 },
      { ml: 6, quantity: 10 },
      { ml: 10, quantity: 8 },
      { ml: 15, quantity: 4 },
      { ml: 30, quantity: 2 },
    ],
    extras: ['A pack of packaging plastic'],
  },
  {
    id: 'silver',
    name: 'Silver Package',
    tier: 'Standard',
    price: 75000,
    includes: [
      { ml: 3, quantity: 6 },
      { ml: 6, quantity: 10 },
      { ml: 10, quantity: 10 },
      { ml: 15, quantity: 6 },
      { ml: 30, quantity: 4 },
      { ml: 50, quantity: 2 },
    ],
    extras: ['Zero consultation fee, packaging etc.'],
  },
  {
    id: 'gold',
    name: 'Gold Package',
    tier: 'Pro',
    price: 100000,
    includes: [
      { ml: 3, quantity: 10 },
      { ml: 6, quantity: 12 },
      { ml: 10, quantity: 12 },
      { ml: 15, quantity: 8 },
      { ml: 30, quantity: 4 },
      { ml: 50, quantity: 4 },
    ],
    extras: ['Zero consultation fee, packaging etc.'],
  },
]

/** Suggested total resale value of the bottles in a starter kit. */
export const starterKitResaleValue = (kit: StarterKit) =>
  kit.includes.reduce((total, item) => total + item.quantity * suggestedSellingPrice(item.ml), 0)

/** Package price subtracted from suggested resale value (before delivery/other costs). */
export const starterKitProjectedMargin = (kit: StarterKit) => starterKitResaleValue(kit) - kit.price

/** Starter-kit Mobile Money details printed on the flyer. */
export const WHOLESALE_PAYMENT = {
  note: 'Confirm your pack and total on WhatsApp before paying.',
  methods: [
    {
      id: 'mtn',
      label: 'MTN Mobile Money (MOMO)',
      number: '652 279 222',
      name: 'Moses Tumbu',
    },
    {
      id: 'orange',
      label: 'Orange Money (OM)',
      number: '699 466 539',
      name: 'Manebo Daniel',
    },
  ],
}

export const WHOLESALE_DELIVERY_NOTE =
  'Delivery is nationwide from Buea. Wholesale delivery timing and cost are confirmed on WhatsApp.'
