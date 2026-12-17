import { IMAGES } from './images'

/**
 * Merchandising collections. These are browsing categories, not stock claims:
 * a product shows in a collection only when its `collections` list in
 * catalog.ts names it. Set `visible: false` to hide a collection everywhere.
 */
export type Collection = {
  id: string
  name: string
  kind: 'audience' | 'mood' | 'occasion'
  line: string
  description: string
  image: string
  visible: boolean
  /** Show on the homepage "Shop by collection" row. */
  onHome: boolean
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'for-her',
    name: 'For Her',
    kind: 'audience',
    line: "Women's Fragrances",
    description: 'Soft florals to sweet gourmands — fragrance that feels like her.',
    image: IMAGES.collections.forHer,
    visible: true,
    onHome: true,
  },
  {
    id: 'for-him',
    name: 'For Him',
    kind: 'audience',
    line: "Men's Fragrances",
    description: 'Woods, spice and quiet confidence — scents for the way he carries himself.',
    image: IMAGES.collections.forHim,
    visible: true,
    onHome: true,
  },
  {
    id: 'unisex',
    name: 'Unisex',
    kind: 'audience',
    line: 'Unisex Fragrances',
    description: 'Scents that belong to whoever wears them best.',
    image: IMAGES.collections.unisex,
    visible: true,
    onHome: true,
  },
  {
    id: 'everyday',
    name: 'Everyday Wear',
    kind: 'occasion',
    line: 'Office, errands, everything in between',
    description: 'Easy, wearable fragrance for the hours that make up your day.',
    image: IMAGES.collections.everyday,
    visible: true,
    onHome: true,
  },
  {
    id: 'special-occasions',
    name: 'Special Occasions',
    kind: 'occasion',
    line: 'Weddings, dinners, celebrations',
    description: 'For the evenings you want to be remembered.',
    image: IMAGES.collections.specialOccasions,
    visible: true,
    onHome: true,
  },
  {
    id: 'gifts',
    name: 'Gift Selections',
    kind: 'occasion',
    line: 'Thoughtful, beautifully simple',
    description: 'A fragrance is a gift that stays with someone long after it is opened.',
    image: IMAGES.collections.gifts,
    visible: true,
    onHome: true,
  },
  {
    id: 'fresh-clean',
    name: 'Fresh & Clean',
    kind: 'mood',
    line: 'Bright · Light · Effortless',
    description: 'Citrus, green and airy scents for warm days and fresh starts.',
    image: IMAGES.collections.freshClean,
    visible: true,
    onHome: false,
  },
  {
    id: 'sweet-sensual',
    name: 'Sweet & Sensual',
    kind: 'mood',
    line: 'Warm · Soft · Inviting',
    description: 'Vanilla, caramel and soft fruit — scents that draw people closer.',
    image: IMAGES.collections.sweetSensual,
    visible: true,
    onHome: false,
  },
  {
    id: 'bold-intense',
    name: 'Bold & Intense',
    kind: 'mood',
    line: 'Deep · Smoky · Magnetic',
    description: 'Oud, spice and resin for when you want your presence felt.',
    image: IMAGES.collections.boldIntense,
    visible: true,
    onHome: false,
  },
]

export const getCollection = (id: string | undefined) => COLLECTIONS.find((c) => c.id === id)

/** Shop URL that shows a collection. Audience collections map to the audience filter. */
export const collectionHref = (c: Collection) => {
  if (c.kind === 'audience') {
    const audience = c.id === 'for-her' ? 'women' : c.id === 'for-him' ? 'men' : 'unisex'
    return `/shop?audience=${audience}`
  }
  return `/shop?collection=${c.id}`
}
