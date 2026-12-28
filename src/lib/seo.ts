import { useEffect } from 'react'

export const HOME_TITLE = 'S & N Fragrance World — 100% Undiluted Perfume Oils | Buea, Cameroon'
export const TITLE_SUFFIX = ' | S & N Fragrance World'
export const DEFAULT_DESCRIPTION =
  'S & N Fragrance World — 100% undiluted perfume oils bottled in Cameroon. Shop 26 fragrances for her, for him and unisex in 6ml–50ml, or explore wholesale starter kits. Order on WhatsApp, with delivery across Cameroon.'

/**
 * Updates the document title and meta description for client-side navigation.
 * Pass `title` without the brand suffix; pass HOME_TITLE (via `isHome`) for the
 * homepage so it keeps its full search-optimised title.
 */
export function usePageMeta(title: string, description?: string, options: { isHome?: boolean } = {}) {
  useEffect(() => {
    document.title = options.isHome ? title : `${title}${TITLE_SUFFIX}`
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, description, options.isHome])
}
