/**
 * Cloudflare Worker entrypoint for S & N Fragrance World.
 *
 * `run_worker_first = true` in `wrangler.toml` sends every request through this
 * handler before static assets. Canonical-host requests are served from the
 * ASSETS binding (which keeps `_headers`, caching and SPA fallback); HTTP,
 * `www` and the legacy `workers.dev` hostname are permanently redirected to
 * `https://snfragranceworld.com/`.
 */
import { canonicalRedirectUrl } from '../src/lib/canonical'

interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const destination = canonicalRedirectUrl(request.url)
    if (destination) return Response.redirect(destination, 301)
    return env.ASSETS.fetch(request)
  },
}
