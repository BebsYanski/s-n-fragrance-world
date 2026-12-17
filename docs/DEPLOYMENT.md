# Deployment and Operations

How the site is built, published to GitHub Pages, verified, and how to adapt it to a
custom domain or another static host.

- **Repository:** <https://github.com/BebsYanski/s-n-fragrance-world> (public)
- **Live site:** <https://bebsyanski.github.io/s-n-fragrance-world/>
- **Hosting:** GitHub Pages, source **GitHub Actions** (not “Deploy from a branch”)
- **Build output:** `dist/` (static files only)

---

## 1. Pipeline overview

Two workflows live in `.github/workflows/`:

| Workflow | File | Trigger | Purpose |
| --- | --- | --- | --- |
| **CI** | `ci.yml` | `pull_request`; `push` to `main` | Quality gate: type-check, lint, format check, unit tests, build |
| **Deploy to GitHub Pages** | `deploy.yml` | `push` to `main`; `workflow_dispatch` | Re-run checks, build for the derived base path/site URL, upload artifact, deploy to Pages |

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
6. `actions/configure-pages@v5`.
7. `actions/upload-pages-artifact@v3` with `path: dist`, `retention-days: 7`.

**Job `deploy`** (needs `build`):

- Environment `github-pages`, URL from `steps.deployment.outputs.page_url`.
- `actions/deploy-pages@v4`.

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
| `SITE_URL` | `scripts/postbuild.mjs` | `https://bebsyanski.github.io/s-n-fragrance-world/` | Absolute public URL of the site (trailing slash added, `https://` added if missing). Replaces `__SITE_URL__` placeholders in `dist/index.html` (canonical, Open Graph, Twitter, JSON-LD) and prefixes `sitemap.xml` URLs. The script warns if the URL path does not start with `BASE_PATH`. |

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
├── images/               # 36 WebP photos (hero, welcome, story, craft, about-wide, promo, products, collections, gallery)
├── icons/icon-192.png, icon-512.png
├── favicon.ico, favicon.svg, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png
├── og-image.jpg
├── site.webmanifest
├── robots.txt
└── sitemap.xml           # 39 URLs: 7 static + 26 products + 6 curated collection shop queries
```

`npm run build` runs `tsc --noEmit`, `vite build` and `node scripts/postbuild.mjs`. The
post-build prints a summary line:

```
[postbuild] site URL: https://bebsyanski.github.io/s-n-fragrance-world/ · base: /s-n-fragrance-world/ · sitemap entries: 39 · 404 fallback written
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

## 5. Initial repository and Pages setup (already done for this project)

For reference, the steps that created the live deployment:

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

---

## 6. Local verification

```bash
# Dev server
npm run dev

# Production build for the Pages project path, then preview at http://localhost:4173/s-n-fragrance-world/
BASE_PATH=/s-n-fragrance-world/ SITE_URL=https://bebsyanski.github.io/s-n-fragrance-world/ npm run build
npm run preview

# Root build (e.g. for a custom domain at /)
npm run build
npm run preview
```

Note: `vite preview` serves the built SPA but does **not** emulate GitHub Pages' 404
fallback for deep links under a sub-path; use the built-in navigation from `/` or a
Pages-like static server. The site works fully when navigated client-side from the home
page.

### Post-deploy live checks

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
9. Add to order → drawer → `/order` preview → WhatsApp link opens with the message
   (on a device with WhatsApp, or inspect the `wa.me` URL).

---

## 7. Custom domain or another host

### Custom domain on GitHub Pages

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

- **Netlify / Cloudflare Pages / Vercel:** build command `npm run build`, output `dist`,
  set `BASE_PATH=/` and `SITE_URL=https://<domain>/`. Add a SPA rewrite
  (`/* → /index.html 200`) so deep links return 200 directly; `404.html` is harmless there.
- **Any web server / bucket:** upload the contents of `dist/`; configure the server to
  serve `404.html` for missing paths, or rewrite unknown paths to `/index.html`. Ensure
  HTTPS.

---

## 8. Rollback and recovery

- **Rollback to a previous deployment:** GitHub Pages keeps previous deployments in the
  Actions run history. Re-run the `deploy` job from an earlier successful run, or revert the
  offending commit on `main` (`git revert <sha>` and push) so the pipeline rebuilds the
  prior state.
- **Failed build:** the live site keeps the last successful deployment; fix the failing
  check locally (`typecheck`, `lint`, `format`, `test`, `build`) and push again.
- **Broken 404 fallback or base path:** check the `Resolve public base path and site URL`
  log and the `[postbuild]` summary line; verify `BASE_PATH` ends with `/` and matches the
  path of `SITE_URL`.
- **Urgent “unpublish”:** Settings → Pages → unpublish, or rename the repo/disable Pages;
  the WhatsApp number and phone links remain available to customers who already have them.

---

## 9. Maintenance calendar and routine tasks

| Cadence | Task |
| --- | --- |
| On every content change | Edit data files, run checks locally, open PR or push to `main`, verify the deploy run and spot-check the live page. |
| Before a promotion starts/ends | Confirm dates in `src/data/promotions.ts`, run tests with injected dates, verify it appears/disappears as expected (no deploy is needed on the day itself because status is computed live). |
| When prices/fees/numbers change | Update `src/data/catalog.ts`/`config.ts` and the duplicated facts in `index.html` (JSON-LD/meta); run tests and build. |
| Monthly | `npm audit` (expect zero vulnerabilities); review `npm outdated` and update dependencies in a PR; verify the live site and deep links. |
| Quarterly | Review [LIMITATIONS_AND_ROADMAP.md](LIMITATIONS_AND_ROADMAP.md) with the business; replace provisional copy/collections with confirmed content; check Google review link and social URLs. |

Dependency updates: keep versions pinned as in `package.json`; update via PR with
`npm ci`, `npm audit`, all checks and the browser QA sweep (see
[TESTING_AND_QA.md](TESTING_AND_QA.md)).

---

## 10. Security and privacy notes for operators

- No secrets exist in the repository or Actions; `deploy.yml` relies on GitHub's OIDC
  token (`id-token: write`) for Pages deployment only.
- No analytics or third-party scripts are injected. If the business later adds analytics,
  choose a privacy-friendly option, update the documentation, and confirm consent
  requirements.
- The contact form does not send email or store data; it opens WhatsApp with a prefilled
  message. Do not add a form endpoint without adding privacy/security documentation.
- `assets/source-images/` is public in the repository (the repo is public) but is not
  deployed to the website. Do not add sensitive photos (customer IDs, addresses, private
  chats) to either folder.
