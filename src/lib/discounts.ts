import { VISITOR_DISCOUNTS, type VisitorDiscount } from '../data/discounts'
import { today } from './pricing'

export type DiscountStatus = 'active' | 'upcoming' | 'expired'
export type ClaimReason = 'invalid' | 'upcoming' | 'expired'

export function discountStatus(d: VisitorDiscount, on = today()): DiscountStatus {
  if (on > d.endDate) return 'expired'
  if (on < d.startDate) return 'upcoming'
  return 'active'
}

/** Normalise a customer-entered offer code (trim, uppercase, strip spaces/punctuation). */
export function normaliseOfferCode(raw: string | null | undefined): string {
  return (raw ?? '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
}

export function findVisitorDiscount(
  code: string | null | undefined,
  discounts: VisitorDiscount[] = VISITOR_DISCOUNTS,
): VisitorDiscount | null {
  const wanted = normaliseOfferCode(code)
  if (!wanted) return null
  return discounts.find((d) => normaliseOfferCode(d.code) === wanted) ?? null
}

/** The active promotion to feature site-wide, or null. */
export function featuredVisitorDiscount(
  on = today(),
  discounts: VisitorDiscount[] = VISITOR_DISCOUNTS,
): VisitorDiscount | null {
  return (
    discounts
      .filter((d) => d.featured && discountStatus(d, on) === 'active')
      .sort((a, b) => b.percent - a.percent)[0] ?? null
  )
}

/** Look up a code for display even if not active yet. */
export function visitorDiscountForCode(code: string | null | undefined): VisitorDiscount | null {
  return findVisitorDiscount(code)
}

/** Validate a code at a given date and return the campaign or a reason. */
export function validateOfferCode(
  code: string | null | undefined,
  on = today(),
  discounts: VisitorDiscount[] = VISITOR_DISCOUNTS,
): { ok: true; discount: VisitorDiscount } | { ok: false; reason: ClaimReason } {
  const discount = findVisitorDiscount(code, discounts)
  if (!discount) return { ok: false, reason: 'invalid' }
  const status = discountStatus(discount, on)
  if (status === 'upcoming') return { ok: false, reason: 'upcoming' }
  if (status === 'expired') return { ok: false, reason: 'expired' }
  return { ok: true, discount }
}

/** Discount amount in whole FCFA for a retail subtotal, or null when not applicable. */
export function discountAmountFor(subtotal: number, discount: VisitorDiscount): number | null {
  if (!Number.isFinite(subtotal) || subtotal <= 0) return null
  if (discount.minSubtotal != null && subtotal < discount.minSubtotal) return null
  const raw = Math.round((subtotal * discount.percent) / 100)
  const capped = discount.maxDiscount != null ? Math.min(raw, discount.maxDiscount) : raw
  return Math.min(subtotal, Math.max(0, capped))
}

export type AppliedDiscount = {
  code: string
  title: string
  percent: number
  amount: number
  subtotalBefore: number
  subtotalAfter: number
}

/** Apply a visitor offer to a retail subtotal (after multi-buy savings), if active and eligible. */
export function applyVisitorDiscount(
  subtotal: number,
  code: string | null | undefined,
  on = today(),
  discounts: VisitorDiscount[] = VISITOR_DISCOUNTS,
): AppliedDiscount | null {
  const valid = validateOfferCode(code, on, discounts)
  if (!valid.ok) return null
  const amount = discountAmountFor(subtotal, valid.discount)
  if (amount == null) return null
  return {
    code: valid.discount.code,
    title: valid.discount.title,
    percent: valid.discount.percent,
    amount,
    subtotalBefore: subtotal,
    subtotalAfter: subtotal - amount,
  }
}
