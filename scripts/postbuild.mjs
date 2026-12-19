#!/usr/bin/env node
/**
 * Post-build step. Runs after `vite build`.
 *
 * 1. Replaces `__SITE_URL__` placeholders in `dist/index.html` with the public
 *    site URL (needed for canonical, Open Graph, Twitter cards and JSON-LD).
 * 2. Writes the SPA fallback for the target host:
 *      - GitHub Pages: `dist/404.html`, which redirects unknown paths to
 *        `<base>?/<route>`; the inline script in index.html restores the URL
 *        before React Router boots.
 *      - Cloudflare Pages (`CF_PAGES=1`): `dist/_redirects` with a 200 rewrite
 *        to `index.html`, plus `_headers` for caching and basic security.
 * 3. Writes `dist/sitemap.xml` and `dist/robots.txt` from the route list and the
 *    product catalogue (`src/data/catalog.ts` is pure data, so Node 22 can
 *    import it directly).
 *
 * Environment:
 *   SITE_URL   Public site URL, with trailing slash. Defaults to the GitHub
 *              Pages project URL, or to `CF_PAGES_URL` on Cloudflare.
 *   BASE_PATH  Path the site is served from. Defaults to `/`.
 *   CF_PAGES   Set to `1` by Cloudflare Pages during a build. Selects the
 *              Cloudflare fallback/headers instead of the GitHub 404 page.
 *   HOSTING    Alternative explicit switch: set to `cloudflare` for the same
 *              behaviour outside Cloudflare's build environment.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const normaliseBase = (value) => {
  const withLeading = value.startsWith('/') ? value : `/${value}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

const isCloudflare =
  process.env.CF_PAGES === '1' || process.env.CF_PAGES === 'true' || process.env.HOSTING === 'cloudflare'

const defaultSiteUrl = isCloudflare
  ? (process.env.CF_PAGES_URL ?? 'https://s-n-fragrance-world.pages.dev/')
  : 'https://bebsyanski.github.io/s-n-fragrance-world/'

const siteUrl = (() => {
  const raw = process.env.SITE_URL ?? defaultSiteUrl
  const withProtocol = /^https?:\/\//.test(raw) ? raw : `https://${raw}`
  return withProtocol.endsWith('/') ? withProtocol : `${withProtocol}/`
})()

const base = normaliseBase(process.env.BASE_PATH ?? '/')

if (base !== '/') {
  try {
    const pathname = new URL(siteUrl).pathname
    if (!pathname.startsWith(base)) {
      console.warn(`[postbuild] Warning: the path of SITE_URL (${pathname}) does not start with BASE_PATH (${base}).`)
    }
  } catch {
    console.warn(`[postbuild] Warning: SITE_URL (${siteUrl}) is not a valid URL.`)
  }
}

/* ---------------- index.html ---------------- */

const indexPath = path.join(dist, 'index.html')
let html
try {
  html = await readFile(indexPath, 'utf8')
} catch {
  console.error('[postbuild] dist/index.html not found — run `vite build` first.')
  process.exit(1)
}

if (!html.includes('__SITE_URL__')) {
  console.warn('[postbuild] Warning: no __SITE_URL__ placeholder found in dist/index.html.')
}
html = html.replaceAll('__SITE_URL__', siteUrl)
await writeFile(indexPath, html)

/* ---------------- SPA fallback for the target host ---------------- */

let fallbackLabel

if (isCloudflare) {
  // Cloudflare Pages applies `_redirects` after checking for a matching static
  // asset, so deep links and client-side routes return index.html with HTTP 200.
  await writeFile(path.join(dist, '_redirects'), '/* /index.html 200\n')

  // Long-lived caching for fingerprinted assets, shorter for content images,
  // and a small set of security headers for every response.
  const headers = [
    '/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  X-Frame-Options: SAMEORIGIN',
    '',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
    '/images/*',
    '  Cache-Control: public, max-age=604800',
    '',
    '/icons/*',
    '  Cache-Control: public, max-age=604800',
    '',
  ].join('\n')
  await writeFile(path.join(dist, '_headers'), headers)
  fallbackLabel = 'Cloudflare Pages _redirects/_headers written'
} else {
  const redirectScript = `<script>
  ;(function () {
    var base = ${JSON.stringify(base)}
    var l = window.location
    var rest = l.pathname.indexOf(base) === 0 ? l.pathname.slice(base.length) : l.pathname.replace(/^\\/+/, '')
    var query = l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : ''
    l.replace(l.protocol + '//' + l.host + base + '?/' + rest.replace(/&/g, '~and~') + query + l.hash)
  })()
</script>`

  // The redirect must run before anything else in <head>.
  const fallbackHtml = html.replace('<head>', `<head>\n    ${redirectScript}`)
  await writeFile(path.join(dist, '404.html'), fallbackHtml)
  fallbackLabel = '404 fallback written'
}

/* ---------------- robots.txt & sitemap.xml ---------------- */

await mkdir(dist, { recursive: true })
await writeFile(
  path.join(dist, 'robots.txt'),
  ['User-agent: *', 'Allow: /', '', `Sitemap: ${siteUrl}sitemap.xml`, ''].join('\n'),
)

// catalog.ts is pure data (no imports, no browser APIs), so Node 22 can import it directly.
const { PRODUCTS } = await import(pathToFileURL(path.join(root, 'src/data/catalog.ts')).href)
// Curated (non-audience) collection ids come straight from the catalogue tags.
const AUDIENCE_COLLECTIONS = new Set(['for-her', 'for-him', 'unisex'])
const collectionIds = [...new Set(PRODUCTS.flatMap((p) => p.collections))].filter((id) => !AUDIENCE_COLLECTIONS.has(id))

const staticRoutes = [
  { path: '', priority: '1.0', changefreq: 'weekly' },
  { path: 'shop', priority: '0.9', changefreq: 'weekly' },
  { path: 'collections', priority: '0.8', changefreq: 'monthly' },
  { path: 'sizes-prices', priority: '0.7', changefreq: 'monthly' },
  { path: 'offers', priority: '0.8', changefreq: 'weekly' },
  { path: 'about', priority: '0.5', changefreq: 'yearly' },
  { path: 'contact', priority: '0.6', changefreq: 'monthly' },
]

const today = new Date().toISOString().slice(0, 10)

const urlEntry = (loc, lastmod, changefreq, priority) =>
  [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n')

const urls = [
  ...staticRoutes.map((r) => urlEntry(`${siteUrl}${r.path}`, today, r.changefreq, r.priority)),
  ...PRODUCTS.map((p) => urlEntry(`${siteUrl}fragrance/${p.id}`, today, 'monthly', '0.6')),
  ...collectionIds.map((id) => urlEntry(`${siteUrl}shop?collection=${id}`, today, 'monthly', '0.5')),
]

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), sitemap)

/* ---------------- summary ---------------- */

const remainingPlaceholders = html.includes('__SITE_URL__')
console.log(
  `[postbuild] site URL: ${siteUrl} · base: ${base} · sitemap entries: ${urls.length} · ${fallbackLabel}${
    remainingPlaceholders ? ' · WARNING: unresolved placeholders' : ''
  }`,
)
