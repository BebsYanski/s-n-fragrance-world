import { describe, expect, it } from 'vitest'

import { MORE_NAV_ITEMS, NAV_ITEMS, PRIMARY_NAV_ITEMS } from './navigation'

describe('navigation', () => {
  it('splits desktop navigation into primary and More items without dropping any links', () => {
    const combined = [...PRIMARY_NAV_ITEMS, ...MORE_NAV_ITEMS].map((item) => item.to)
    expect(new Set(combined)).toEqual(new Set(NAV_ITEMS.map((item) => item.to)))
    expect(combined).toHaveLength(NAV_ITEMS.length)
  })

  it('keeps the desktop bar to a concise set of primary links', () => {
    expect(PRIMARY_NAV_ITEMS.map((item) => item.to)).toEqual(['/', '/shop', '/collections', '/offers'])
    expect(MORE_NAV_ITEMS.map((item) => item.to)).toEqual([
      '/sizes-prices',
      '/custom-blends',
      '/wholesale',
      '/about',
      '/contact',
    ])
  })
})
