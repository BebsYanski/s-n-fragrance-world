import { describe, expect, it } from 'vitest'
import { VISITOR_DISCOUNTS, type VisitorDiscount } from '../data/discounts'
import {
  applyVisitorDiscount,
  discountAmountFor,
  discountStatus,
  featuredVisitorDiscount,
  findVisitorDiscount,
  normaliseOfferCode,
  validateOfferCode,
} from './discounts'

const campaign: VisitorDiscount = {
  id: 'test-campaign',
  code: 'TEST5',
  title: 'Test discount',
  kicker: 'Test',
  description: 'A test campaign.',
  percent: 5,
  startDate: '2026-12-01',
  endDate: '2027-02-28',
  minSubtotal: null,
  maxDiscount: null,
  terms: [],
  featured: true,
}
const testDiscounts = [campaign]

describe('visitor discounts', () => {
  it('has no visitor campaigns configured and rejects unconfigured codes', () => {
    expect(VISITOR_DISCOUNTS).toEqual([])
    expect(featuredVisitorDiscount('2026-12-30')).toBeNull()
    expect(validateOfferCode('OLDWELCOME', '2026-12-30')).toEqual({ ok: false, reason: 'invalid' })
    expect(applyVisitorDiscount(5000, 'OLDWELCOME', '2026-12-30')).toBeNull()
  })

  it('treats start and end dates as inclusive', () => {
    expect(discountStatus(campaign, '2026-11-30')).toBe('upcoming')
    expect(discountStatus(campaign, '2026-12-01')).toBe('active')
    expect(discountStatus(campaign, '2027-02-28')).toBe('active')
    expect(discountStatus(campaign, '2027-03-01')).toBe('expired')
  })

  it('normalises and finds codes case-insensitively', () => {
    expect(normaliseOfferCode(' test5 ')).toBe('TEST5')
    expect(normaliseOfferCode('sn-web-5!')).toBe('SN-WEB-5')
    expect(findVisitorDiscount('test5', testDiscounts)?.id).toBe(campaign.id)
    expect(findVisitorDiscount('NOPE')).toBeNull()
  })

  it('features the active campaign and hides it after expiry', () => {
    expect(featuredVisitorDiscount('2026-12-30', testDiscounts)?.code).toBe(campaign.code)
    expect(featuredVisitorDiscount('2027-03-01', testDiscounts)).toBeNull()
  })

  it('validates codes with a reason when they cannot be used', () => {
    expect(validateOfferCode('test5', '2026-12-30', testDiscounts)).toEqual({ ok: true, discount: campaign })
    expect(validateOfferCode('NOPE', '2026-12-30', testDiscounts)).toEqual({ ok: false, reason: 'invalid' })
    expect(validateOfferCode('TEST5', '2026-11-30', testDiscounts)).toEqual({ ok: false, reason: 'upcoming' })
    expect(validateOfferCode('TEST5', '2027-03-01', testDiscounts)).toEqual({ ok: false, reason: 'expired' })
  })

  it('calculates a whole-FCFA percentage of the retail subtotal', () => {
    expect(discountAmountFor(10000, campaign)).toBe(500)
    expect(discountAmountFor(5000, campaign)).toBe(250)
    expect(discountAmountFor(0, campaign)).toBeNull()
  })

  it('respects a minimum subtotal and a maximum discount when configured', () => {
    const limited: VisitorDiscount = { ...campaign, minSubtotal: 5000, maxDiscount: 300 }
    expect(discountAmountFor(4000, limited)).toBeNull()
    expect(discountAmountFor(5000, limited)).toBe(250)
    expect(discountAmountFor(10000, limited)).toBe(300)
  })

  it('applies an active code to produce before/after totals', () => {
    expect(applyVisitorDiscount(5000, ' test5 ', '2026-12-30', testDiscounts)).toEqual({
      code: 'TEST5',
      title: campaign.title,
      percent: 5,
      amount: 250,
      subtotalBefore: 5000,
      subtotalAfter: 4750,
    })
  })

  it('ignores unknown, expired and ineligible codes', () => {
    expect(applyVisitorDiscount(5000, 'NOPE', '2026-12-30', testDiscounts)).toBeNull()
    expect(applyVisitorDiscount(5000, 'TEST5', '2027-03-01', testDiscounts)).toBeNull()
    expect(applyVisitorDiscount(0, 'TEST5', '2026-12-30', testDiscounts)).toBeNull()
  })
})
