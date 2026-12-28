import { describe, expect, it } from 'vitest'
import {
  RESELLER_UNIT_PRICES,
  STARTER_KITS,
  WHOLESALE_PRICE_LIST,
  starterKitProjectedMargin,
  starterKitResaleValue,
  suggestedSellingPrice,
} from '../data/wholesale'

describe('wholesale price list', () => {
  it('matches the flyer minimum order prices and bottle counts', () => {
    expect(WHOLESALE_PRICE_LIST).toEqual([
      { ml: 3, bottles: 12, price: 6000 },
      { ml: 6, bottles: 12, price: 18000 },
      { ml: 10, bottles: 10, price: 20000 },
      { ml: 15, bottles: 6, price: 18000 },
    ])
  })
})

describe('starter kits', () => {
  it('lists the three packages and prices from the flyer', () => {
    expect(STARTER_KITS.map((k) => [k.id, k.price])).toEqual([
      ['bronze', 50000],
      ['silver', 75000],
      ['gold', 100000],
    ])
  })

  it('has buying and suggested selling prices for every kit bottle size', () => {
    expect(RESELLER_UNIT_PRICES.map((p) => p.ml)).toEqual([3, 6, 10, 15, 30, 50])
    expect(suggestedSellingPrice(50)).toBe(10000)
  })

  it('calculates suggested resale values from the flyer contents', () => {
    expect(starterKitResaleValue(STARTER_KITS[0])).toBe(86000)
    expect(starterKitResaleValue(STARTER_KITS[1])).toBe(138000)
    expect(starterKitResaleValue(STARTER_KITS[2])).toBe(182000)
  })

  it('calculates projected margins before delivery and other costs', () => {
    expect(starterKitProjectedMargin(STARTER_KITS[0])).toBe(36000)
    expect(starterKitProjectedMargin(STARTER_KITS[1])).toBe(63000)
    expect(starterKitProjectedMargin(STARTER_KITS[2])).toBe(82000)
  })
})
