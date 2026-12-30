import type { Audience } from '../data/catalog'

export type NavItem = { to: string; label: string; end?: boolean }

export const NAV_ITEMS: NavItem[] = [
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

// Keep the desktop bar spacious: secondary destinations live in a “More”
// disclosure, while the mobile menu and footer still show every link.
const MORE_NAV_PATHS = new Set(['/custom-blends', '/sizes-prices', '/wholesale', '/about', '/contact'])

export const PRIMARY_NAV_ITEMS = NAV_ITEMS.filter((item) => !MORE_NAV_PATHS.has(item.to))
export const MORE_NAV_ITEMS = NAV_ITEMS.filter((item) => MORE_NAV_PATHS.has(item.to))

export const shopAudienceHref = (audience: Audience) => `/shop?audience=${audience}`
export const shopCollectionHref = (collectionId: string) => `/shop?collection=${collectionId}`
