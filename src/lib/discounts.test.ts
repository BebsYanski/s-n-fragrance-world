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

const campaign = VISITOR_DISCOUNTS[0]

describe('visitor discounts', () => {
  it('treats start and end dates as inclusive', () => {
    expect(discountStatus(campaign, '2026-11-30')).toBe('upcoming')
    expect(discountStatus(campaign, '2026-12-01')).toBe('active')
    expect(discountStatus(campaign, '2027-02-28')).toBe('active')
    expect(discountStatus(campaign, '2027-03-01')).toBe('expired')
  })

  it('normalises and finds codes case-insensitively', () => {
    expect(normaliseOfferCode(' snweb5 ')).toBe('SNWEB5')
    expect(normaliseOfferCode('sn-web-5!')).toBe('SN-WEB-5')
    expect(findVisitorDiscount('snweb5')?.id).toBe(campaign.id)
    expect(findVisitorDiscount('NOPE')).toBeNull()
  })

  it('features the active campaign and hides it after expiry', () => {
    expect(featuredVisitorDiscount('2026-12-30')?.code).toBe(campaign.code)
    expect(featuredVisitorDiscount('2027-03-01')).toBeNull()
  })

  it('validates codes with a reason when they cannot be used', () => {
    expect(validateOfferCode('snweb5', '2026-12-30')).toEqual({ ok: true, discount: campaign })
    expect(validateOfferCode('NOPE', '2026-12-30')).toEqual({ ok: false, reason: 'invalid' })
    expect(validateOfferCode('SNWEB5', '2026-11-30')).toEqual({ ok: false, reason: 'upcoming' })
    expect(validateOfferCode('SNWEB5', '2027-03-01')).toEqual({ ok: false, reason: 'expired' })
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
    expect(applyVisitorDiscount(5000, ' snweb5 ', '2026-12-30')).toEqual({
      code: 'SNWEB5',
      title: campaign.title,
      percent: 5,
      amount: 250,
      subtotalBefore: 5000,
      subtotalAfter: 4750,
    })
  })

  it('ignores unknown, expired and ineligible codes', () => {
    expect(applyVisitorDiscount(5000, 'NOPE', '2026-12-30')).toBeNull()
    expect(applyVisitorDiscount(5000, 'SNWEB5', '2027-03-01')).toBeNull()
    expect(applyVisitorDiscount(0, 'SNWEB5', '2026-12-30')).toBeNull()
  })
})
