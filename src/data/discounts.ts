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

export const VISITOR_DISCOUNTS: VisitorDiscount[] = []
