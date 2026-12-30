/**
 * Website visitor offers.
 *
 * Business-configurable discount campaigns. A campaign is shown only between
 * its start and end dates (inclusive), so expired offers disappear from the
 * site automatically. Edit the code, percentage, dates and terms here.
 *
 * IMPORTANT: the percentage, dates and terms are a proposed campaign and
 * should be confirmed by S & N Fragrance World before promoting it broadly.
 * The site applies the discount to the retail perfume-oil subtotal (after
 * multi-buy savings) and never to delivery, wholesale or custom blends.
 */
export type VisitorDiscount = {
  id: string
  /** Code customers type, copy or share on WhatsApp. */
  code: string
  title: string
  kicker: string
  description: string
  /** Whole-number percentage off the eligible retail subtotal. */
  percent: number
  startDate: string
  endDate: string
  /** Minimum retail subtotal after multi-buy savings, or null for none. */
  minSubtotal: number | null
  /** Maximum discount in FCFA, or null for no cap. */
  maxDiscount: number | null
  terms: string[]
  /** Used for the site-wide banner and offers page when active. */
  featured: boolean
}

export const VISITOR_DISCOUNTS: VisitorDiscount[] = [
  {
    id: 'website-welcome-2026',
    code: 'SNWEB5',
    title: '5% off for website visitors',
    kicker: 'A little thank-you',
    description:
      'Planning your order from our website? Use code SNWEB5 for 5% off the perfume oils in your retail order.',
    percent: 5,
    startDate: '2026-12-01',
    endDate: '2027-02-28',
    minSubtotal: null,
    maxDiscount: null,
    terms: [
      'Valid 1 December 2026 – 28 February 2027.',
      'Applies to the perfume-oil subtotal of retail orders placed through the website, after multi-buy savings.',
      'Delivery fees, wholesale orders, starter kits and custom blends are not discounted.',
      'One code per order. S & N confirms every order and availability on WhatsApp.',
      'S & N may end or change this offer at any time.',
    ],
    featured: true,
  },
]
