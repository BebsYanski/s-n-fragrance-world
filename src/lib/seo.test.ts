import { describe, expect, it } from 'vitest'

import { canonicalPageUrl } from './seo'

describe('canonicalPageUrl', () => {
  it('uses the origin and route path without query strings or hashes', () => {
    expect(canonicalPageUrl('https://snfragranceworld.com', '/fragrance/amber?size=10#details')).toBe(
      'https://snfragranceworld.com/fragrance/amber',
    )
  })

  it('removes trailing slashes from non-root routes', () => {
    expect(canonicalPageUrl('https://snfragranceworld.com', '/shop/')).toBe('https://snfragranceworld.com/shop')
  })

  it('preserves the root slash', () => {
    expect(canonicalPageUrl('https://snfragranceworld.com', '/')).toBe('https://snfragranceworld.com/')
  })
})
