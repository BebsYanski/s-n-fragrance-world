import { describe, expect, it } from 'vitest'
import type { CartLine } from './pricing'
import { buildOrderMessage, quickMessage, whatsappLink } from './whatsapp'

const on = '2026-12-14'

describe('buildOrderMessage', () => {
  it('lists products, sizes, quantities and prices', () => {
    const msg = buildOrderMessage(
      [
        { productId: 'pink-chiffon', ml: 10, qty: 2 },
        { productId: 'baccarat-rouge', ml: 50, qty: 1 },
      ],
      { name: 'Ngozi', location: 'Molyko, Buea', method: 'buea', instructions: 'Call when close' },
      on,
    )
    expect(msg).toContain('My name is Ngozi.')
    expect(msg).toContain('1. Product: Pink Chiffon')
    expect(msg).toContain('   Size: 10ml')
    expect(msg).toContain('   Quantity: 2')
    expect(msg).toContain('   Price: 3,000 FCFA each')
    expect(msg).toContain('2. Product: Baccarat Rouge')
    expect(msg).toContain('   Size: 50ml')
    expect(msg).toContain('   Price: 13,000 FCFA each')
    expect(msg).toContain('Delivery (Within Buea): 1,000 FCFA')
    expect(msg).toContain('Delivery Location: Molyko, Buea')
    expect(msg).toContain('Instructions: Call when close')
    expect(msg).toContain('Please confirm availability and delivery arrangements.')
  })

  it('adds multi-buy savings and delivery to the total', () => {
    // 3 × 6ml = 5,000 instead of 6,000; + 1,000 Buea delivery
    const msg = buildOrderMessage(
      [
        { productId: 'pink-chiffon', ml: 6, qty: 2 },
        { productId: 'yara-candy', ml: 6, qty: 1 },
      ],
      { name: '', location: 'Bomaka', method: 'buea', instructions: '' },
      on,
    )
    expect(msg).toContain('Items: 6,000 FCFA')
    expect(msg).toContain('Multi-buy savings: −1,000 FCFA')
    expect(msg).toContain('Subtotal: 5,000 FCFA')
    expect(msg).toContain('Total: 6,000 FCFA')
    expect(msg).not.toContain('My name')
  })

  it('uses the 1,500 FCFA out-of-town fee', () => {
    const msg = buildOrderMessage(
      [{ productId: 'oud-dove', ml: 30, qty: 1 }],
      { name: 'Paul', location: 'Douala, Bonamoussadi', method: 'out-of-town', instructions: '' },
      on,
    )
    expect(msg).toContain('Delivery (Out of town (anywhere in Cameroon)): 1,500 FCFA')
    expect(msg).toContain('Total: 9,500 FCFA')
  })

  it('explains pickup clearly as a pickup point, with no fee', () => {
    const msg = buildOrderMessage(
      [{ productId: 'creed-aventus', ml: 20, qty: 1 }],
      { name: 'Ada', location: '', method: 'pickup', instructions: '' },
      on,
    )
    expect(msg).toContain('Total: 5,000 FCFA')
    expect(msg).toContain("Collection: Pickup at Moki's Garage, Buea")
    expect(msg).toContain('Tuesday to Friday, 9:00 AM – 4:00 PM')
    expect(msg).not.toContain('Delivery')
  })

  it('never leaks raw unsanitised instructions without the label', () => {
    const msg = buildOrderMessage(
      [{ productId: 'pink-chiffon', ml: 10, qty: 1 }],
      { name: '  ', location: '  ', method: 'pickup', instructions: '  ' },
      on,
    )
    expect(msg).not.toContain('Instructions:')
    expect(msg).not.toContain('My name is')
  })

  it('includes an active website offer in the subtotal and total', () => {
    const msg = buildOrderMessage(
      [{ productId: 'pink-chiffon', ml: 10, qty: 1 }],
      { name: 'Ada', location: 'Molyko, Buea', method: 'buea', instructions: '', discountCode: 'snweb5' },
      '2026-12-14',
    )
    expect(msg).toContain('Subtotal: 3,000 FCFA')
    expect(msg).toContain('Website offer (SNWEB5, 5%): −150 FCFA')
    expect(msg).toContain('Subtotal after offer: 2,850 FCFA')
    expect(msg).toContain('Delivery (Within Buea): 1,000 FCFA')
    expect(msg).toContain('Total: 3,850 FCFA')
  })

  it('ignores expired or unknown website offers', () => {
    const lines: CartLine[] = [{ productId: 'pink-chiffon', ml: 10, qty: 1 }]
    const details = { name: '', location: '', method: 'pickup', instructions: '' }
    expect(buildOrderMessage(lines, { ...details, discountCode: 'SNWEB5' }, '2027-03-01')).not.toContain(
      'Website offer',
    )
    expect(buildOrderMessage(lines, { ...details, discountCode: 'NOPE' }, on)).not.toContain('Website offer')
  })
})

describe('whatsapp links', () => {
  it('builds an encoded wa.me link', () => {
    expect(whatsappLink('Hello & welcome')).toBe('https://wa.me/237652279222?text=Hello%20%26%20welcome')
  })

  it('prefixes quick messages with the business name', () => {
    const url = quickMessage('I have a question.')
    expect(url).toMatch(/^https:\/\/wa\.me\/237652279222\?text=/)
    expect(decodeURIComponent(url.split('text=')[1])).toBe('Hello S & N Fragrance World! I have a question.')
  })
})
