import { useEffect } from 'react'

export const HOME_TITLE = 'S & N Fragrance World — 100% Undiluted Perfume Oils | Buea, Cameroon'
export const TITLE_SUFFIX = ' | S & N Fragrance World'
export const DEFAULT_DESCRIPTION =
  'S & N Fragrance World — 100% undiluted perfume oils bottled in Cameroon. Shop 26 fragrances for her, for him and unisex in 6ml–50ml, or explore wholesale starter kits. Order on WhatsApp, with delivery across Cameroon.'

/** Build a clean canonical URL for a route, excluding filters, search terms and hashes. */
export function canonicalPageUrl(origin: string, pathname: string): string {
  const routePath = pathname.split(/[?#]/, 1)[0] || '/'
  const path = routePath.length > 1 ? routePath.replace(/\/+$/, '') : routePath
  return new URL(path, origin).toString()
}

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  let element = document.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
  if (!element) {
    const isLink = attribute === 'href'
    element = document.createElement(isLink ? 'link' : 'meta')
    if (isLink) {
      element.setAttribute('rel', 'canonical')
    } else {
      const match = selector.match(/\[(?:name|property)="([^"]+)"\]/)
      if (match) {
        const key = selector.startsWith('meta[property=') ? 'property' : 'name'
        element.setAttribute(key, match[1])
      }
    }
    document.head.appendChild(element)
  }
  element.setAttribute(attribute, value)
}

/**
 * Updates document and social metadata during client-side navigation.
 * Search/filter query strings are intentionally excluded from canonical URLs.
 */
export function usePageMeta(title: string, description?: string, options: { isHome?: boolean } = {}) {
  useEffect(() => {
    const pageTitle = options.isHome ? title : `${title}${TITLE_SUFFIX}`
    const pageDescription = description ?? DEFAULT_DESCRIPTION
    const canonical = canonicalPageUrl(window.location.origin, window.location.pathname)

    document.title = pageTitle
    setMeta('meta[name="description"]', 'content', pageDescription)
    setMeta('link[rel="canonical"]', 'href', canonical)
    setMeta('meta[property="og:title"]', 'content', pageTitle)
    setMeta('meta[property="og:description"]', 'content', pageDescription)
    setMeta('meta[property="og:url"]', 'content', canonical)
    setMeta('meta[name="twitter:title"]', 'content', pageTitle)
    setMeta('meta[name="twitter:description"]', 'content', pageDescription)
  }, [title, description, options.isHome])
}
