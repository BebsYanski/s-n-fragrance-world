import { MULTI_BUY, SIZES, getProduct, type SizeMl } from '../data/catalog'
import { PROMOTIONS, type Promotion } from '../data/promotions'

/* ---------------- Clock ---------------- */

/** Today as YYYY-MM-DD in the visitor's local time. */
export function today(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/* ---------------- Money ---------------- */

export const fcfa = (n: number) => `${n.toLocaleString('en-US')} FCFA`

/* ---------------- Prices ---------------- */

/** Active price for a bottle size on a given date (defaults to today). */
export function priceFor(ml: SizeMl, on = today()): number {
  const size = SIZES.find((s) => s.ml === ml)
  if (!size) return 0
  const current = [...size.prices].filter((x) => x.from <= on).sort((a, b) => (a.from < b.from ? 1 : -1))[0]
  return current?.price ?? size.prices[0].price
}

/** Next scheduled price change for a size, if any. */
export function upcomingPrice(ml: SizeMl, on = today()) {
  const size = SIZES.find((s) => s.ml === ml)
  return size?.prices.filter((x) => x.from > on).sort((a, b) => (a.from < b.from ? -1 : 1))[0] ?? null
}

/** Lowest single-bottle price across the given sizes. */
export function lowestPrice(sizes: SizeMl[], on = today()) {
  return Math.min(...sizes.map((s) => priceFor(s, on)))
}

/* ---------------- Promotions ---------------- */

export type PromoStatus = 'active' | 'upcoming' | 'expired'

export function promoStatus(p: Promotion, on = today()): PromoStatus {
  if (on > p.endDate) return 'expired'
  if (on < p.startDate) return 'upcoming'
  return 'active'
}

/** Live and upcoming promotions (never expired), active first, then by featured rank. */
export function livePromotions(on = today()) {
  return PROMOTIONS.filter((p) => promoStatus(p, on) !== 'expired').sort((a, b) => {
    const sa = promoStatus(a, on) === 'active' ? 0 : 1
    const sb = promoStatus(b, on) === 'active' ? 0 : 1
    return sa - sb || b.featuredRank - a.featuredRank
  })
}

/** The active promotion to feature on the homepage, or null. */
export function featuredPromotion(on = today()) {
  return (
    PROMOTIONS.filter((p) => promoStatus(p, on) === 'active').sort((a, b) => b.featuredRank - a.featuredRank)[0] ?? null
  )
}

/** Whole days remaining until the promotion ends (0 = last day). */
export function daysLeft(p: Promotion, on = today()) {
  const ms = new Date(p.endDate + 'T00:00:00').getTime() - new Date(on + 'T00:00:00').getTime()
  return Math.max(0, Math.round(ms / 86400000))
}

export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function formatRange(start: string, end: string) {
  const s = new Date(start + 'T00:00:00')
  const e = new Date(end + 'T00:00:00')
  const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }
  return sameMonth
    ? `${s.getDate()} – ${e.toLocaleDateString('en-GB', { ...opts, year: 'numeric' })}`
    : `${s.toLocaleDateString('en-GB', opts)} – ${e.toLocaleDateString('en-GB', { ...opts, year: 'numeric' })}`
}

/* ---------------- Cart totals ---------------- */

export type CartLine = { productId: string; ml: SizeMl; qty: number }

type Rule = { quantity: number; price: number; label: string }

function rulesFor(ml: SizeMl, on: string): Rule[] {
  const rules: Rule[] = MULTI_BUY.filter((m) => m.ml === ml).map((m) => ({
    quantity: m.quantity,
    price: m.price,
    label: `${m.quantity} × ${ml}ml for ${fcfa(m.price)}`,
  }))
  PROMOTIONS.filter((p) => promoStatus(p, on) === 'active').forEach((p) =>
    p.deals.forEach((d) => {
      if (d.cartRule && d.cartRule.ml === ml) {
        rules.push({
          quantity: d.cartRule.quantity,
          price: d.cartRule.price,
          label: `${p.title}: ${d.cartRule.quantity} × ${ml}ml for ${fcfa(d.cartRule.price)}`,
        })
      }
    }),
  )
  return rules
}

/** Cheapest way to price `qty` bottles of one size, using multi-buy rules (small DP). */
function bestPrice(ml: SizeMl, qty: number, on: string) {
  const unit = priceFor(ml, on)
  const rules = rulesFor(ml, on)
  const best: { cost: number; used: string[] }[] = [{ cost: 0, used: [] }]
  for (let n = 1; n <= qty; n++) {
    let cand: { cost: number; used: string[] } = {
      cost: best[n - 1].cost + unit,
      used: best[n - 1].used,
    }
    for (const r of rules) {
      if (r.quantity <= n && best[n - r.quantity].cost + r.price < cand.cost) {
        cand = {
          cost: best[n - r.quantity].cost + r.price,
          used: [...best[n - r.quantity].used, r.label],
        }
      }
    }
    best[n] = cand
  }
  return best[qty]
}

function summarise(labels: string[]) {
  const m = new Map<string, number>()
  labels.forEach((l) => m.set(l, (m.get(l) ?? 0) + 1))
  return [...m.entries()].map(([label, times]) => (times > 1 ? `${label} (×${times})` : label))
}

/**
 * Totals for a set of cart lines.
 * Multi-buy offers (standing + active promotional rules) are applied per bottle
 * size across fragrances — mix any fragrances in the same size.
 */
export function cartTotals(lines: CartLine[], on = today()) {
  const valid = lines.filter((l) => getProduct(l.productId))
  const listTotal = valid.reduce((s, l) => s + priceFor(l.ml, on) * l.qty, 0)
  const bySize = new Map<SizeMl, number>()
  valid.forEach((l) => bySize.set(l.ml, (bySize.get(l.ml) ?? 0) + l.qty))
  let subtotal = 0
  const applied: string[] = []
  bySize.forEach((qty, ml) => {
    const r = bestPrice(ml, qty, on)
    subtotal += r.cost
    r.used.forEach((u) => applied.push(u))
  })
  const count = valid.reduce((s, l) => s + l.qty, 0)
  return { listTotal, subtotal, savings: listTotal - subtotal, applied: summarise(applied), count }
}

/** Saving from the standing multi-buy offer for a given size/quantity, or null. */
export function multiBuySaving(ml: SizeMl, quantity: number, on = today()) {
  const rule = MULTI_BUY.find((m) => m.ml === ml && m.quantity === quantity)
  if (!rule) return null
  const was = priceFor(ml, on) * quantity
  return { price: rule.price, was, save: was - rule.price }
}
