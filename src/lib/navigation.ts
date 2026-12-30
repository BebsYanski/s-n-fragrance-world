import type { Audience } from '../data/catalog'

export const NAV_ITEMS: { to: string; label: string; end?: boolean }[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/sizes-prices', label: 'Sizes & Prices' },
  { to: '/offers', label: 'Special Offers' },
  { to: '/custom-blends', label: 'Custom Blends' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export const shopAudienceHref = (audience: Audience) => `/shop?audience=${audience}`
export const shopCollectionHref = (collectionId: string) => `/shop?collection=${collectionId}`
