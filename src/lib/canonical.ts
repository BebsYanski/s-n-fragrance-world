/**
 * Canonical production origin and edge redirect rules.
 *
 * Shared by the Cloudflare Worker entrypoint (`worker/index.ts`): HTML, assets,
 * sitemap and robots must all resolve on the apex HTTPS domain. Legacy hostnames
 * (`www`, the original `workers.dev` address) and plain HTTP redirect there with
 * a permanent 301 so search engines see a single origin.
 */
export const CANONICAL_ORIGIN = 'https://snfragranceworld.com'
export const CANONICAL_HOST = 'snfragranceworld.com'

export const LEGACY_HOSTS = ['www.snfragranceworld.com', 's-n-fragrance-world.bebongnchu-yannick.workers.dev'] as const

const legacyHostSet = new Set<string>(LEGACY_HOSTS)

/** Return the URL to redirect to, or null when the request is already canonical. */
export function canonicalRedirectUrl(rawUrl: string): string | null {
  const url = new URL(rawUrl)

  // Leave local previews, preview deployments and tests untouched.
  if (url.hostname !== CANONICAL_HOST && !legacyHostSet.has(url.hostname)) return null

  if (url.hostname === CANONICAL_HOST && url.protocol === 'https:') return null

  return new URL(`${url.pathname}${url.search}`, CANONICAL_ORIGIN).toString()
}
