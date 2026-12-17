import { describe, expect, it } from 'vitest'
import type { SizeMl } from '../data/catalog'
import { PROMOTIONS } from '../data/promotions'
import {
  cartTotals,
  daysLeft,
  fcfa,
  featuredPromotion,
  formatRange,
  livePromotions,
  lowestPrice,
  multiBuySaving,
  priceFor,
  promoStatus,
  today,
  upcomingPrice,
  type CartLine,
} from './pricing'

describe('today', () => {
  it('returns a local YYYY-MM-DD date', () => {
    expect(today()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('priceFor', () => {
  it('uses the price list for each size', () => {
    expect(priceFor(6, '2026-12-17')).toBe(2000)
    expect(priceFor(10, '2026-12-17')).toBe(3000)
    expect(priceFor(15, '2026-12-17')).toBe(4000)
    expect(priceFor(20, '2026-12-17')).toBe(5000)
    expect(priceFor(30, '2026-12-17')).toBe(8000)
  })

  it('applies the 50ml price change on 1 December 2026', () => {
    expect(priceFor(50, '2026-11-30')).toBe(10000)
    expect(priceFor(50, '2026-12-01')).toBe(13000)
    expect(priceFor(50, '2026-12-17')).toBe(13000)
  })

  it('reports the next scheduled price change', () => {
    expect(upcomingPrice(50, '2026-11-30')).toEqual({ from: '2026-12-01', price: 13000 })
    expect(upcomingPrice(50, '2026-12-01')).toBeNull()
    expect(upcomingPrice(10, '2026-12-17')).toBeNull()
  })

  it('finds the lowest price across sizes', () => {
    expect(lowestPrice([6, 10, 50], '2026-12-17')).toBe(2000)
  })
})

describe('promotions', () => {
  const anniversary = PROMOTIONS.find((p) => p.id === 'anniversary-bundles')!
  const gift = PROMOTIONS.find((p) => p.id === 'anniversary-gift')!

  it('treats start and end dates as inclusive', () => {
    expect(promoStatus(anniversary, '2026-12-11')).toBe('upcoming')
    expect(promoStatus(anniversary, '2026-12-12')).toBe('active')
    expect(promoStatus(anniversary, '2026-12-20')).toBe('active')
    expect(promoStatus(anniversary, '2026-12-21')).toBe('expired')
  })

  it('hides expired promotions and features the active one', () => {
    expect(featuredPromotion('2026-12-14')?.id).toBe('anniversary-bundles')
    expect(livePromotions('2026-12-14').map((p) => p.id)).toEqual(['anniversary-bundles'])
    expect(promoStatus(gift, '2026-12-14')).toBe('expired')
    expect(featuredPromotion('2026-12-02')?.id).toBe('anniversary-gift')
    expect(featuredPromotion('2026-12-22')).toBeNull()
    expect(livePromotions('2026-12-22')).toEqual([])
  })

  it('lists upcoming promotions after active ones and never expired', () => {
    const live = livePromotions('2026-12-05')
    expect(live.map((p) => p.id)).toEqual(['anniversary-gift', 'anniversary-bundles'])
  })

  it('counts whole days left', () => {
    expect(daysLeft(anniversary, '2026-12-17')).toBe(3)
    expect(daysLeft(anniversary, '2026-12-20')).toBe(0)
  })

  it('formats date ranges', () => {
    expect(formatRange('2026-12-12', '2026-12-20')).toBe('12 – 20 December 2026')
    expect(formatRange('2026-12-28', '2027-01-03')).toBe('28 December – 3 January 2027')
  })
})

describe('cartTotals', () => {
  const on = '2026-12-14'

  it('prices single bottles with no savings', () => {
    const t = cartTotals([{ productId: 'pink-chiffon', ml: 10, qty: 1 }], on)
    expect(t.listTotal).toBe(3000)
    expect(t.subtotal).toBe(3000)
    expect(t.savings).toBe(0)
    expect(t.applied).toEqual([])
    expect(t.count).toBe(1)
  })

  it('applies standing multi-buys across mixed fragrances of the same size', () => {
    const t = cartTotals(
      [
        { productId: 'pink-chiffon', ml: 6, qty: 2 },
        { productId: 'yara-candy', ml: 6, qty: 1 },
      ],
      on,
    )
    expect(t.listTotal).toBe(6000)
    expect(t.subtotal).toBe(5000)
    expect(t.savings).toBe(1000)
    expect(t.applied).toEqual(['3 × 6ml for 5,000 FCFA'])
  })

  it('uses the 4 × 10ml multi-buy for four bottles', () => {
    const t = cartTotals(
      [
        { productId: 'pink-chiffon', ml: 10, qty: 2 },
        { productId: 'baccarat-rouge', ml: 10, qty: 2 },
      ],
      on,
    )
    expect(t.subtotal).toBe(10000)
    expect(t.savings).toBe(2000)
  })

  it('applies the active anniversary 5 × 10ml rule only while it runs', () => {
    const lines: CartLine[] = [{ productId: 'pink-chiffon', ml: 10, qty: 5 }]
    const during = cartTotals(lines, '2026-12-14')
    expect(during.subtotal).toBe(10000)
    expect(during.applied[0]).toContain('One-Year Anniversary Bundles')

    const after = cartTotals(lines, '2026-12-22')
    // 4 for 10,000 + 1 at 3,000
    expect(after.subtotal).toBe(13000)
  })

  it('applies the 3 × 20ml and 2 × 30ml rules', () => {
    expect(cartTotals([{ productId: 'pink-chiffon', ml: 20, qty: 3 }], on).subtotal).toBe(13000)
    expect(cartTotals([{ productId: 'pink-chiffon', ml: 30, qty: 2 }], on).subtotal).toBe(14000)
  })

  it('finds the cheapest combination for larger quantities', () => {
    // 6 × 10ml during the anniversary = 10,000 + 3,000 = 13,000
    expect(cartTotals([{ productId: 'pink-chiffon', ml: 10, qty: 6 }], on).subtotal).toBe(13000)
    // 4 × 10ml after the anniversary = 10,000; 8 × 10ml = 20,000
    expect(cartTotals([{ productId: 'pink-chiffon', ml: 10, qty: 8 }], '2026-12-22').subtotal).toBe(20000)
    // 3 × 6ml twice = 10,000 (cheaper than 18,000 list)
    expect(cartTotals([{ productId: 'pink-chiffon', ml: 6, qty: 6 }], on).subtotal).toBe(10000)
  })

  it('prices 50ml at the current price', () => {
    const fifty: SizeMl = 50
    const t = cartTotals([{ productId: 'baccarat-rouge', ml: fifty, qty: 1 }], '2026-12-14')
    expect(t.subtotal).toBe(13000)
    expect(cartTotals([{ productId: 'baccarat-rouge', ml: fifty, qty: 1 }], '2026-11-30').subtotal).toBe(10000)
  })

  it('ignores unknown products', () => {
    const t = cartTotals([{ productId: 'does-not-exist', ml: 10, qty: 5 }], on)
    expect(t).toEqual({ listTotal: 0, subtotal: 0, savings: 0, applied: [], count: 0 })
  })

  it('combines sizes independently', () => {
    const t = cartTotals(
      [
        { productId: 'pink-chiffon', ml: 6, qty: 3 },
        { productId: 'yara-candy', ml: 20, qty: 3 },
      ],
      on,
    )
    expect(t.subtotal).toBe(18000)
    // 3 × 6ml saves 1,000; 3 × 20ml saves 2,000
    expect(t.savings).toBe(3000)
    expect(t.applied).toHaveLength(2)
  })
})

describe('multiBuySaving', () => {
  it('calculates the saving for a standing offer', () => {
    expect(multiBuySaving(30, 2, '2026-12-17')).toEqual({ price: 14000, was: 16000, save: 2000 })
    expect(multiBuySaving(15, 3, '2026-12-17')).toBeNull()
  })
})

describe('fcfa', () => {
  it('formats amounts with thousands separators', () => {
    expect(fcfa(13000)).toBe('13,000 FCFA')
    expect(fcfa(0)).toBe('0 FCFA')
  })
})
