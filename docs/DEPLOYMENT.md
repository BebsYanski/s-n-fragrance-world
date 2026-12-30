# Deployment and Operations

How the site is built, published to Cloudflare Workers (recommended) or GitHub Pages
(fallback), verified, and how to adapt it to a custom domain or another static host.

- **Repository:** <https://github.com/BebsYanski/s-n-fragrance-world> (public)
- **Production URL:** <https://snfragranceworld.com/> (canonical)
- **Additional/legacy hostnames:** `www.snfragranceworld.com` and
  `s-n-fragrance-world.bebongnchu-yannick.workers.dev` — both redirect 301 to the apex;
  plain HTTP on the apex also redirects 301 to HTTPS
- **Hosting:** Cloudflare Workers with Static Assets via **Workers Builds** — no additional hosting service required.
- **Live fallback:** GitHub Pages — <https://bebsyanski.github.io/s-n-fragrance-world/>
- **GitHub Pages setup:** source **GitHub Actions** (not “Deploy from a branch”)
- **Build output:** `dist/` (static files only)

---

## 0. Hosting strategy and the mobile-network issue

The site is a static SPA and can be published on any HTTPS static host. It is live on
GitHub Pages today and is prepared for **Cloudflare** (Workers Static Assets or Pages) as
the primary host.

### Why Cloudflare is the recommended production host

GitHub Pages serves from Fastly. Some mobile carriers in Cameroon route or resolve
`github.io` poorly, so the site can open on Starlink/Wi-Fi while failing to load on
mobile data even though the deployment itself is healthy. Cloudflare operates a point of
presence in **Douala (DLA)** with local peering (including MTN/CAMIX), so
`*.workers.dev`, `*.pages.dev` — and later a custom domain on Cloudflare — is served from
within Cameroon and is generally more reliable on local mobile networks.

Cloudflare's free plan covers this traffic profile, serves static files over HTTPS from
Cloudflare's edge, and needs no server. Cloudflare's current dashboard flow for new
Git-connected sites is **Workers Builds** (the screen shows *Build command*, *Deploy
command `npx wrangler deploy`* and *Build variables*), which deploys the built folder as
a Worker with Static Assets. A Cloudflare Pages project (`CF_PAGES=1`, `_redirects`) is
also supported by the build script.

### What changes in the build

`scripts/postbuild.mjs` detects the Cloudflare target automatically:

- **Workers Builds (`WORKERS_CI=1`):**
  - `wrangler.toml` sets `main = "worker/index.ts"`, `[assets] directory = "./dist"`,
    `binding = "ASSETS"`, `run_worker_first = true` and
    `not_found_handling = "single-page-application"`. `worker/index.ts` runs before
    assets: it 301-redirects HTTP on the apex, `www.snfragranceworld.com` and the legacy
    `workers.dev` hostname to `https://snfragranceworld.com/` (same path/query), and
    delegates all other requests (including canonical HTTPS, previews and localhost) to
    `env.ASSETS.fetch(request)`, which keeps `_headers`, caching and SPA fallback. Deep
    links and reloads return `index.html` with HTTP 200 at the original URL (no
    `404.html` is generated).
  - writes `dist/_headers` — long-lived caching for hashed `/assets/*`, one week for
    `/images/*` and `/icons/*`, plus `X-Content-Type-Options`, `Referrer-Policy` and
    `X-Frame-Options` (Workers Static Assets parses `_headers` natively).
  - URLs in `index.html`, `sitemap.xml` and `robots.txt` use `SITE_URL`. For production,
    set the Workers Builds variable `SITE_URL` to `https://snfragranceworld.com/`.
    If it is omitted, the post-build defaults to that custom domain.
- **Cloudflare Pages (`CF_PAGES=1`):** writes `dist/_redirects` (`/* /index.html 200`) and
  `dist/_headers`; `SITE_URL` defaults to `CF_PAGES_URL`.
- **GitHub Pages (default):** writes `dist/404.html` with the redirect script.

Cloudflare serves the site from the domain root, so `BASE_PATH=/`.

The GitHub Pages workflow remains in place as a fallback and as an independent check
that the sub-path build still works. The GitHub Pages build continues to use `404.html`;
Cloudflare ignores it.

---

## 1. GitHub Pages pipeline overview

Two workflows live in `.github/workflows/`:

| Workflow | File | Trigger | Purpose |
| --- | --- | --- | --- |
| **CI** | `ci.yml` | `pull_request`; `push` to `main` | Quality gate: type-check, lint, format check, unit tests, build |
| **Deploy to GitHub Pages** | `deploy.yml` | `push` to `main`; `workflow_dispatch` | Re-run checks, build for the derived base path/site URL, upload artifact, deploy to Pages |

These workflows publish the GitHub Pages fallback. Cloudflare (recommended; §5.1)
deploys from the same `main` branch through Cloudflare's Git integration and does not
need a workflow in this repository.

### 1.1 `ci.yml`

Runner: `ubuntu-latest`, Node 22 with npm cache, concurrency group `ci-${{ github.ref }}`
with `cancel-in-progress: true`, permissions `contents: read`.

Steps: checkout → setup Node 22 → `npm ci` → `npm run typecheck` → `npm run lint` →
`npm run format` → `npm test` → `npm run build` (default base `/`).

### 1.2 `deploy.yml`

Permissions: `contents: read`, `pages: write`, `id-token: write`. Concurrency group `pages`
with `cancel-in-progress: false` so an in-progress deployment is never interrupted
mid-publish.

**Job `build`:**

1. Checkout, setup Node 22 + npm cache.
2. `npm ci`.
3. `npm run typecheck`, `npm run lint`, `npm test`.
4. **Resolve public base path and site URL** (`id: site`):
   - Lowercases owner and repository name.
   - If the repository is `<owner>.github.io`, `BASE=/`; otherwise `BASE=/<repo>/`.
   - `SITE_URL=https://<owner>.github.io<BASE>`.
   - Example for this repository: `BASE=/s-n-fragrance-world/`,
     `SITE_URL=https://bebsyanski.github.io/s-n-fragrance-world/`.
5. `npm run build` with `BASE_PATH` and `SITE_URL` environment variables.
6. `actions/configure-pages@v6`.
7. `actions/upload-pages-artifact@v5` with `path: dist`, `retention-days: 7`.

**Job `deploy`** (needs `build`):

- Environment `github-pages`, URL from `steps.deployment.outputs.page_url`.
- `actions/deploy-pages@v5`.

### 1.3 Typical flow

```
push / merge to main
   ├─► CI (verify)
   └─► Deploy: build ──► deploy-pages ──► https://bebsyanski.github.io/s-n-fragrance-world/
```

A red check in either workflow should block merging/release. Only the `deploy` job has
Pages write permission and OIDC token access.

---

## 2. Environment variables

| Variable | Used by | Default | Meaning |
| --- | --- | --- | --- |
| `BASE_PATH` | `vite.config.ts`, `scripts/postbuild.mjs` | `/` | URL path prefix of the site; normalised to leading and trailing slash. Becomes Vite `base`, React Router `basename` (via `import.meta.env.BASE_URL`), asset URLs (`asset()`), the 404 redirect base, sitemap/robots URLs. |
| `SITE_URL` | `scripts/postbuild.mjs` | GitHub Pages URL, or `CF_PAGES_URL` on Cloudflare Pages | Absolute public URL of the site (trailing slash added, `https://` added if missing). Replaces `__SITE_URL__` placeholders in `dist/index.html` (canonical, Open Graph, Twitter, JSON-LD) and prefixes `sitemap.xml` URLs. On Workers Builds set it to the Worker URL or custom domain; the script warns if it is omitted or if its path does not start with `BASE_PATH`. |
| `WORKERS_CI` | `scripts/postbuild.mjs` | unset | Set automatically to `1` by Cloudflare Workers Builds. Selects the Workers output (`_headers`, no `_redirects`/`404.html`; SPA fallback via `wrangler.toml`). |
| `CF_PAGES` | `scripts/postbuild.mjs` | unset | Set automatically to `1` by Cloudflare Pages. Selects the Pages output (`_redirects`/`_headers`). |
| `CF_PAGES_URL` | `scripts/postbuild.mjs` | unset | Set automatically by Cloudflare Pages to the deployment URL. Used as the `SITE_URL` fallback when `SITE_URL` is not set. |
| `HOSTING` | `scripts/postbuild.mjs` | unset | Optional explicit switch for local testing: `cloudflare-workers`, `cloudflare-pages` or `cloudflare` (Pages behaviour). |

`vite.config.ts` reads `process.env.BASE_PATH ?? '/'`; these are **build-time** variables
only. There are no runtime secrets or environment files.

---

## 3. Build output (`dist/`)

```
dist/
├── index.html            # App shell; __SITE_URL__ replaced; SPA-restore script in head
├── 404.html              # Copy of index.html with Pages redirect script injected first in <head>
├── assets/
│   ├── index-<hash>.js   # App bundle (React, Router, framer-motion, data, logic)
│   ├── index-<hash>.css  # Tailwind output
│   └── *-<hash>.woff2    # Self-hosted Cormorant Garamond & Jost subsets
├── images/               # 40 WebP images (hero, welcome, story, craft, about-wide, promo, products, collections, gallery, founders, wholesale flyers)
├── icons/icon-192.png, icon-512.png
├── favicon.ico, favicon.svg, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png
├── og-image.jpg
├── site.webmanifest
├── robots.txt
└── sitemap.xml           # 35 URLs: 9 static (incl. /custom-blends, /wholesale, /about) + 26 products (no filtered query URLs)
```

`npm run build` runs `tsc --noEmit`, `vite build` and `node scripts/postbuild.mjs`. The
post-build prints a summary line:

```
[postbuild] site URL: https://bebsyanski.github.io/s-n-fragrance-world/ · base: /s-n-fragrance-world/ · sitemap entries: 35 · 404 fallback written
```

**Cloudflare Workers build (`WORKERS_CI=1`).** `dist/` contains `_headers` (and no
`_redirects` or `404.html`); `wrangler deploy` uploads `dist/` as Worker Static Assets
with SPA fallback from `wrangler.toml`:

```
[postbuild] site URL: https://snfragranceworld.com/ · base: / · sitemap entries: 35 · Cloudflare Workers _headers written (SPA fallback + redirects via worker/index.ts + wrangler.toml)
```

**Cloudflare Pages build (`CF_PAGES=1`).** `dist/` contains `_redirects` and `_headers`
instead of `404.html`, and the injected URLs use the Cloudflare site URL:

```
[postbuild] site URL: https://s-n-fragrance-world.pages.dev/ · base: / · sitemap entries: 35 · Cloudflare Pages _redirects/_headers written
```

---

## 4. GitHub Pages SPA fallback (why `404.html` exists)

Static hosts return 404 for `/s-n-fragrance-world/shop` because no file exists at that
path. GitHub Pages serves `404.html` from the site root for any missing path, so:

1. `scripts/postbuild.mjs` creates `dist/404.html` from the built `index.html` and injects
   this script as the very first thing in `<head>`:

   ```js
   ;(function () {
     var base = "/s-n-fragrance-world/"
     var l = window.location
     var rest = l.pathname.indexOf(base) === 0 ? l.pathname.slice(base.length) : l.pathname.replace(/^\/+/, '')
     var query = l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : ''
     l.replace(l.protocol + '//' + l.host + base + '?/' + rest.replace(/&/g, '~and~') + query + l.hash)
   })()
   ```

2. The browser navigates to `<base>?/<route>[&<query>][#hash]`, which is a real file
   (`index.html`) and returns 200.
3. A small restore script at the top of `index.html` detects `?/…`, decodes `~and~` back
   to `&`, rebuilds the original path + query + hash and calls
   `history.replaceState` **before** the React bundle runs, so React Router sees the clean
   URL.
4. Unknown paths render the in-app Not Found page; valid deep links, query strings
   (`/shop?audience=women&sort=popular`), product pages and hashes (`/contact#faq`) render
   normally.

This behaviour was verified against a local server that mimics Pages (returns `404.html`
with status 404 for missing files under `/s-n-fragrance-world/`) — see
[TESTING_AND_QA.md](TESTING_AND_QA.md) §5.

**Trade-off:** a first-load deep link returns HTTP 404 while rendering the full page.
Search engines still index the URL (Google renders JS and the sitemap lists the canonical
URL), but a host with native rewrites (Netlify, Cloudflare Pages, Vercel, a custom server)
would return 200 directly.

---

## 5. Initial repository and GitHub Pages setup (fallback; already done for this project)

For reference, the steps that created the live GitHub Pages deployment:

```bash
# 1. Repository (public) and first push
git init -b main
git add -A
git commit -m "Initial commit: S & N Fragrance World storefront"
gh repo create BebsYanski/s-n-fragrance-world --public --source=. --push

# 2. Repository metadata (optional but recommended)
gh repo edit BebsYanski/s-n-fragrance-world \
  --description "Official online storefront for S & N Fragrance World — 100% undiluted perfume oils, Buea, Cameroon" \
  --homepage "https://bebsyanski.github.io/s-n-fragrance-world/" \
  --add-topic react --add-topic vite --add-topic tailwindcss --add-topic github-pages --add-topic small-business

# 3. Enable Pages with GitHub Actions as the source
gh api -X POST repos/BebsYanski/s-n-fragrance-world/pages -f build_type=workflow
# (If Pages already exists, use PUT /repos/{owner}/{repo}/pages with -f build_type=workflow.)

# 4. Push triggers deploy.yml; monitor it
gh run list --repo BebsYanski/s-n-fragrance-world
gh run watch --repo BebsYanski/s-n-fragrance-world
```

**Manual redeploy:** Actions → “Deploy to GitHub Pages” → Run workflow (uses
`workflow_dispatch`), or push an empty commit to `main`.

**If Pages is not yet enabled:** repository → Settings → Pages → Build and deployment →
Source: **GitHub Actions**. The deploy workflow will fail with a Pages-not-enabled error
until this is set or the API call above is made.

### 5.1 Cloudflare Workers setup (recommended primary host)

Cloudflare's current Git-connected flow for static sites is **Workers Builds**: Cloudflare
builds the repository and runs `npx wrangler deploy`, and `wrangler.toml` uploads `dist/`
as **Static Assets** on a Worker. It is free for this traffic profile and served from
Cloudflare's edge (including the Douala PoP). The URL is
`https://s-n-fragrance-world.<your-subdomain>.workers.dev/` (shown in the Worker's
**Overview** / **Settings → Domains & Routes**) or a custom domain. **Current production
state:** custom domain `https://snfragranceworld.com/` is attached to the Worker and is
the canonical origin; the legacy `workers.dev` host and `www` hostname redirect to it.

**Dashboard (automatic on every push):**

1. Sign in to the Cloudflare dashboard → **Workers & Pages** → **Create** →
   **Workers** → **Import a repository** (or **Connect to Git**).
2. Authorise GitHub if prompted and select **BebsYanski/s-n-fragrance-world**.
3. Worker name: **`s-n-fragrance-world`** (must match `name` in `wrangler.toml`; if the
   name is taken, choose another and update `wrangler.toml` and `SITE_URL`).
4. Production branch: **`main`**.
5. Build settings:
   - **Build command:** **`npm run build`** (Cloudflare runs `npm ci`/`npm install`
     itself before the build command — do not include `npm ci` again).
   - **Deploy command:** **`npx wrangler deploy`** (the default; `wrangler` is pinned in
     `devDependencies` and `wrangler.toml` points it at `dist/`).
   - **Root directory:** **`/`**.
6. Build variables and secrets (Production — and Preview if desired):

   | Variable | Value |
   | --- | --- |
   | `NODE_VERSION` | `22` |
   | `BASE_PATH` | `/` |
   | `SITE_URL` | `https://snfragranceworld.com/` |

   `SITE_URL` must be `https://snfragranceworld.com/` for production. If a stale
   `workers.dev` value is still configured, it overrides the code default and causes
   canonical/OG/sitemap URLs to point at the wrong host. Keep the www hostname as a
   redirect to the root domain so search engines see one canonical origin.

7. **Save and deploy**. Cloudflare detects `WORKERS_CI=1`, the post-build writes
   `_headers` (no `_redirects`/`404.html`), and `wrangler deploy` uploads `dist/` plus
   the `worker/index.ts` entrypoint with SPA routing from
   `[assets] not_found_handling = "single-page-application"`. Custom domain is configured
   under the Worker's **Settings → Domains & Routes** (apex
   `snfragranceworld.com`; add `www.snfragranceworld.com` too so the Worker can redirect
   it). DNS is proxied through Cloudflare with automatic HTTPS.
8. Every subsequent push to `main` (and PR previews, if enabled) builds and deploys
   automatically. No GitHub secrets or workflow changes are needed for this option.

**CLI alternative (if you prefer deploying from this machine):**

```bash
# One-time: authenticate Wrangler in a browser (or set CLOUDFLARE_API_TOKEN)
npx wrangler login

# Build for Cloudflare Workers and deploy
WORKERS_CI=1 BASE_PATH=/ SITE_URL=https://snfragranceworld.com/ npm run build
npx wrangler deploy
```

For non-interactive CI, set `CLOUDFLARE_API_TOKEN` (account permission **Workers
Scripts: Edit**) and `CLOUDFLARE_ACCOUNT_ID` in the environment instead of
`wrangler login`.

**If the Worker name or URL differs:** choose a unique `name` in `wrangler.toml` and set
`SITE_URL` (and the repository homepage) to the production custom domain. If the custom
domain or legacy Worker hostname changes, update `CANONICAL_HOST`/`LEGACY_HOSTS` in
`src/lib/canonical.ts` (and its tests) as well as `SITE_URL`.

**Alternatively — Cloudflare Pages:** if you create a classic Pages project instead
(*Create → Pages → Connect to Git*, build command `npm run build`, build output directory
`dist`, same build variables), Cloudflare sets `CF_PAGES=1` and the post-build emits
`_redirects`/`_headers`; the site is served at `https://s-n-fragrance-world.pages.dev/`.
`wrangler.toml` is not used by Pages; configure the output directory in the dashboard.

**Verification after the first deployment:** run the Cloudflare checks in §6.1 and the
post-deploy live checks below, then test the URL on a Cameroonian mobile network (not
only Wi-Fi).

---

## 6. Local verification

```bash
# Dev server
npm run dev

# Production build for the Cloudflare Workers target, then preview at http://localhost:4173/
WORKERS_CI=1 BASE_PATH=/ SITE_URL=https://snfragranceworld.com/ npm run build
npm run preview

# GitHub Pages sub-path build
BASE_PATH=/s-n-fragrance-world/ SITE_URL=https://bebsyanski.github.io/s-n-fragrance-world/ npm run build
npm run preview
```

Note: `vite preview` serves the built SPA but does **not** emulate GitHub Pages' 404
fallback for deep links under a sub-path; use the built-in navigation from `/` or a
Pages-like static server. The site works fully when navigated client-side from the home
page.

### 6.1 Cloudflare build verification

```bash
# Build exactly as Workers Builds does
WORKERS_CI=1 BASE_PATH=/ SITE_URL=https://snfragranceworld.com/ npm run build

# Expected:
ls dist/_headers                      # exists
test ! -e dist/404.html                # GitHub fallback NOT generated
test ! -e dist/_redirects              # Workers uses not_found_handling instead
cat dist/_headers                      # cache + security headers
grep -o 'https://snfragranceworld.com[^"<]*' dist/index.html | sort -u | head
head -8 dist/sitemap.xml               # <loc> uses SITE_URL
cat dist/robots.txt                    # Sitemap points to SITE_URL

# Optional: validate the Wrangler config + worker/index.ts bundle without uploading
npx wrangler deploy --dry-run --outdir /tmp/sn-worker-dry-run

# Optional: run the Worker + static assets locally on http://127.0.0.1:8787
npx wrangler dev --port 8787 --ip 127.0.0.1

# Optional: Cloudflare Pages variant
CF_PAGES=1 BASE_PATH=/ SITE_URL=https://s-n-fragrance-world.pages.dev/ npm run build
ls dist/_redirects dist/_headers       # both exist; no 404.html
```

`HOSTING=cloudflare-workers` or `HOSTING=cloudflare-pages` are equivalent explicit
switches for local testing when the Cloudflare CI variables are not convenient.

### Post-deploy live checks (Cloudflare Workers)

1. `https://snfragranceworld.com/` loads with styles, hero image and logo.
2. Deep link `…/fragrance/baccarat-rouge` returns HTTP **200** (served by SPA fallback)
   and renders the product with the right title/h1 and no missing images.
3. Deep link with query `…/shop?audience=women&sort=popular` shows Women's Fragrances
   with sort set.
4. `…/contact#faq` scrolls to FAQ; `…/about#team` shows the founder/partner profiles and
   their portraits.
5. An unknown path (e.g. `…/does-not-exist`) renders the in-app Not Found page with
   HTTP 200 (single-page-application mode).
6. `…/sitemap.xml` has **35** `<loc>` entries all on `https://snfragranceworld.com/`, and
   `…/robots.txt` points to `https://snfragranceworld.com/sitemap.xml`.
7. View source: canonical, `og:image`, JSON-LD (`url`, `foundingDate`, `founder`,
   `member` images) contain `https://snfragranceworld.com/` (no `__SITE_URL__`).
8. `…/og-image.jpg` returns the 1200×630 image; founder/partner WebPs return 200 with
   `image/webp`.
9. Response headers on `/assets/*` include `Cache-Control: public, max-age=31536000,
   immutable`; responses include `X-Content-Type-Options: nosniff`.
10. **Canonical redirects** (check with `curl -sSI`): `http://snfragranceworld.com/…`
    → `301` to `https://snfragranceworld.com/…` (path/query preserved);
    `https://s-n-fragrance-world.bebongnchu-yannick.workers.dev/…` → `301` to
    `https://snfragranceworld.com/…` (path/query preserved);
    `https://www.snfragranceworld.com/…` → `301` to the apex. **Observed 30 Dec 2026:**
    an existing Cloudflare dashboard redirect rule handles `www` before the Worker and
    currently lands on `https://snfragranceworld.com/` (root, path/query dropped). To
    preserve deep-link paths, update that dashboard rule (or route `www` to the Worker),
    which already implements path/query-preserving 301s in `src/lib/canonical.ts`.
11. Add to order → drawer → `/order` preview → WhatsApp link opens with the message.
12. **Open the URL on a mobile-data connection in Cameroon** (ideally both MTN and
    Orange), not only Wi-Fi/Starlink, and repeat checks 1–4.

### Post-deploy live checks (GitHub Pages fallback)

1. `https://bebsyanski.github.io/s-n-fragrance-world/` loads with styles, hero image and
   logo.
2. Deep link `…/s-n-fragrance-world/fragrance/baccarat-rouge` loads directly (after the
   404 redirect) with the right title/h1 and no missing images.
3. Deep link with query `…/s-n-fragrance-world/shop?audience=women&sort=popular` shows
   Women's Fragrances with sort set.
4. `…/s-n-fragrance-world/contact#faq` scrolls to FAQ.
5. An unknown path (e.g. `…/s-n-fragrance-world/does-not-exist`) shows the Not Found
   page.
6. `…/s-n-fragrance-world/sitemap.xml` and `robots.txt` resolve and use the full public
   URL.
7. View source: canonical, `og:image`, JSON-LD contain `https://bebsyanski.github.io/s-n-fragrance-world/`
   (no `__SITE_URL__`).
8. `https://bebsyanski.github.io/s-n-fragrance-world/og-image.jpg` returns the 1200×630
   image.
9. Add to order → drawer → `/order` preview → WhatsApp link opens with the message.

---

## 7. Custom domain or another host

### Custom domain on Cloudflare Workers (recommended for maximum reach)

If some mobile networks block `*.workers.dev` / `*.pages.dev` as well as `github.io`, a
custom domain on Cloudflare is the most reliable option: the domain is served from
Cloudflare's Douala edge, with free automatic HTTPS and no path prefix.

1. Register or transfer a domain (e.g. `snfragranceworld.com`) and add it to Cloudflare
   (free plan — Cloudflare becomes the DNS provider).
2. Cloudflare Workers & Pages → worker **s-n-fragrance-world** → **Settings → Domains &
   Routes** → **Add** → **Custom domain** → add the apex `snfragranceworld.com` (and
   `www.snfragranceworld.com` so Worker code can redirect it), or a wildcard route.
3. Set the production `SITE_URL` build variable to `https://snfragranceworld.com/` (and
   keep `BASE_PATH=/`), then retry/redeploy the latest deployment.
4. Canonical host handling lives in `worker/index.ts` + `src/lib/canonical.ts`: HTTP,
   `www` and the legacy `workers.dev` hostname 301 to the apex HTTPS origin; confirm the
   SSL certificate is active for both apex and `www`. If a dashboard Redirect Rule exists
   for `www`, it runs before the Worker: set it to dynamic path/query forwarding (or route
   `www` to the Worker) so deep links are not collapsed to the root.
5. Re-run the Cloudflare live checks in §6.1 against the custom domain.

`wrangler.toml` does not need to change for a different custom domain, but
`CANONICAL_ORIGIN`/`CANONICAL_HOST`/`LEGACY_HOSTS` in `src/lib/canonical.ts`, its tests,
the production `SITE_URL` and this documentation must be updated if the canonical host
changes.

### Custom domain on Cloudflare Pages (alternative)

Cloudflare Pages → project → **Custom domains** → **Set up a custom domain**, then set
`SITE_URL` to the custom domain and redeploy. The rest is identical.

### Custom domain on GitHub Pages (fallback)

1. Choose `https://www.yourdomain.cm/` (or apex). GitHub recommends a `CNAME` record for
   `www` → `bebsyanski.github.io` and A/ALIAS records for apex.
2. In GitHub → Settings → Pages → Custom domain, enter the domain (GitHub creates a
   `CNAME` file on the `gh-pages` branch it manages; if you prefer, commit `public/CNAME`
   containing the domain).
3. Change the workflow environment variables step to build for the root:
   `BASE_PATH=/` and `SITE_URL=https://www.yourdomain.cm/` (or override the `site` step
   logic). If you keep the project path on a custom domain, set both accordingly.
4. Enable “Enforce HTTPS”.
5. Update the live-check URLs and `siteConfig`/`index.html` only if the domain appears in
   copy (it does not; URLs are injected at build).
6. Re-run the deploy and verify the live checks above.

### Other static hosts

- **Cloudflare Workers (recommended):** see §5.1 — connect the repo in Workers Builds
  with build command `npm run build`, deploy command `npx wrangler deploy`, `BASE_PATH=/`
  and `SITE_URL=https://<worker-or-domain>/`; `WORKERS_CI=1` makes the post-build emit
  `_headers` and `wrangler.toml` supplies the SPA fallback.
- **Cloudflare Pages:** see §5.1 — connect the repo with build command `npm run build`,
  output `dist`, `BASE_PATH=/`, `SITE_URL=https://<domain>/`; `CF_PAGES=1` makes the
  post-build emit `_redirects`/`_headers` automatically.
- **Netlify / Vercel:** build command `npm run build`, output `dist`, set `BASE_PATH=/`
  and `SITE_URL=https://<domain>/`. Add a SPA rewrite (`/* → /index.html 200`) so deep
  links return 200 directly; `404.html` is harmless there.
- **Any web server / bucket:** upload the contents of `dist/`; configure the server to
  serve `404.html` for missing paths, or rewrite unknown paths to `/index.html`. Ensure
  HTTPS.

---

## 8. Rollback and recovery

- **Rollback to a previous deployment:** Cloudflare Workers keeps every version under
  the Worker's **Deployments** tab; open an earlier successful deployment and roll back
  to it. Cloudflare Pages keeps every deployment in the project's **Deployments** list;
  open an earlier successful deployment and choose **Rollback to this deployment**.
  GitHub Pages keeps previous deployments in the Actions run history; re-run the `deploy`
  job from an earlier successful run. Alternatively revert the offending commit on `main`
  (`git revert <sha>` and push) so the pipeline rebuilds the prior state.
- **Failed build:** the live site keeps the last successful deployment; fix the failing
  check locally (`typecheck`, `lint`, `format`, `test`, `build`) and push again.
- **Wrong canonical/OG/sitemap host:** check that the `SITE_URL` build variable is
  `https://snfragranceworld.com/` (with trailing slash) and that `BASE_PATH=/`. The
  `[postbuild]` summary line prints the URL that was compiled in. Also check
  `src/lib/canonical.ts` if redirects target the wrong origin.
- **Redirect loop or local dev redirect:** `canonicalRedirectUrl()` only acts on the
  canonical host and `LEGACY_HOSTS`; localhost, preview deployments and GitHub Pages
  pass through. Confirm `run_worker_first = true` and the `ASSETS` binding in
  `wrangler.toml`, and validate with `npx wrangler deploy --dry-run`.
- **Broken 404 fallback or base path:** check the `Resolve public base path and site URL`
  log and the `[postbuild]` summary line; verify `BASE_PATH` ends with `/` and matches the
  path of `SITE_URL`.
- **Urgent “unpublish”:** Workers & Pages → delete/disable the Worker or Pages project,
  or rename the repo/disable Pages; the WhatsApp number and phone links remain available
  to customers who already have them.

---

## 9. Maintenance calendar and routine tasks

| Cadence | Task |
| --- | --- |
| On every content change | Edit data files, run checks locally, open PR or push to `main`, verify the deploy run and spot-check the live page. |
| Before a promotion starts/ends | Confirm dates in `src/data/promotions.ts`, run tests with injected dates, verify it appears/disappears as expected (no deploy is needed on the day itself because status is computed live). |
| When prices/fees/numbers change | Update `src/data/catalog.ts`/`config.ts` and the duplicated facts in `index.html` (JSON-LD/meta); run tests and build. |
| When founder/team details change | Update `src/data/founders.ts` (and `src/data/images.ts` if portraits change), the JSON-LD `founder`/`member`/`foundingDate` in `index.html`, and `docs/CONTENT_AND_ASSETS.md` §1.2/§5. |
| Monthly | `npm audit` (expect zero vulnerabilities); review `npm outdated` and update dependencies in a PR; verify the live site and deep links. |
| Quarterly | Review [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md) with the business; replace provisional copy/collections with confirmed content; check Google review link and social URLs. |

Dependency updates: keep versions pinned as in `package.json`; update via PR with
`npm ci`, `npm audit`, all checks and the browser QA sweep (see
[TESTING_AND_QA.md](TESTING_AND_QA.md)).

---

## 10. Security and privacy notes for operators

- No secrets exist in the repository or Actions; `deploy.yml` relies on GitHub's OIDC
  token (`id-token: write`) for Pages deployment only. Cloudflare Workers Builds /
  Pages' Git integration keeps its own GitHub authorisation in Cloudflare; no Cloudflare
  credentials are stored in this repository. If you later add a Wrangler deploy from
  another CI, store the API token and account ID as encrypted GitHub secrets or
  Cloudflare environment variables, never in committed files.
- No analytics or third-party scripts are injected. If the business later adds analytics,
  choose a privacy-friendly option, update the documentation, and confirm consent
  requirements.
- The contact form does not send email or store data; it opens WhatsApp with a prefilled
  message. Do not add a form endpoint without adding privacy/security documentation.
- `assets/source-images/` is public in the repository (the repo is public) but is not
  deployed to the website. Do not add sensitive photos (customer IDs, addresses, private
  chats) to either folder.
