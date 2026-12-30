import { describe, expect, it } from 'vitest'

import { canonicalRedirectUrl } from './canonical'

describe('canonicalRedirectUrl', () => {
  it('redirects plain HTTP on the canonical host to HTTPS and keeps the path and query', () => {
    expect(canonicalRedirectUrl('http://snfragranceworld.com/shop?audience=women')).toBe(
      'https://snfragranceworld.com/shop?audience=women',
    )
  })

  it('leaves the canonical HTTPS origin untouched', () => {
    expect(canonicalRedirectUrl('https://snfragranceworld.com/about#team')).toBeNull()
    expect(canonicalRedirectUrl('https://snfragranceworld.com/fragrance/oud-dove')).toBeNull()
  })

  it('redirects the www hostname to the apex domain', () => {
    expect(canonicalRedirectUrl('https://www.snfragranceworld.com/wholesale')).toBe(
      'https://snfragranceworld.com/wholesale',
    )
    expect(canonicalRedirectUrl('http://www.snfragranceworld.com/')).toBe('https://snfragranceworld.com/')
  })

  it('redirects the legacy workers.dev hostname to the custom domain', () => {
    expect(canonicalRedirectUrl('https://s-n-fragrance-world.bebongnchu-yannick.workers.dev/about')).toBe(
      'https://snfragranceworld.com/about',
    )
    expect(canonicalRedirectUrl('http://s-n-fragrance-world.bebongnchu-yannick.workers.dev/')).toBe(
      'https://snfragranceworld.com/',
    )
  })

  it('does not touch local previews, preview deployments or other hosts', () => {
    expect(canonicalRedirectUrl('http://localhost:8787/about')).toBeNull()
    expect(canonicalRedirectUrl('https://preview-branch.s-n-fragrance-world.workers.dev/')).toBeNull()
    expect(canonicalRedirectUrl('https://bebsyanski.github.io/s-n-fragrance-world/')).toBeNull()
  })
})
