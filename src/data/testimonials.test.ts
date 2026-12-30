import { describe, expect, it } from 'vitest'

import { siteConfig } from './config'

describe('testimonials', () => {
  it('contains real Google reviews with names, quotes and 1–5 star ratings', () => {
    expect(siteConfig.testimonials.length).toBeGreaterThanOrEqual(6)
    for (const testimonial of siteConfig.testimonials) {
      expect(testimonial.name.trim().length).toBeGreaterThan(0)
      expect(testimonial.quote.trim().length).toBeGreaterThan(0)
      expect(testimonial.rating).toBeGreaterThanOrEqual(1)
      expect(testimonial.rating).toBeLessThanOrEqual(5)
      expect(testimonial.source).toBe('Google')
    }
  })

  it('keeps the Google rating summary and listing link consistent with the displayed reviews', () => {
    const summary = siteConfig.googleReviews
    expect(summary.rating).toBeGreaterThan(0)
    expect(summary.rating).toBeLessThanOrEqual(5)
    expect(summary.count).toBeGreaterThanOrEqual(siteConfig.testimonials.length)
    expect(summary.capturedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(summary.listingUrl).toMatch(/^https:\/\/maps\.google\.com\/\?cid=\d+$/)
  })

  it('does not duplicate the same review', () => {
    const keys = siteConfig.testimonials.map((t) => `${t.name}|${t.quote}`)
    expect(new Set(keys).size).toBe(keys.length)
  })
})
