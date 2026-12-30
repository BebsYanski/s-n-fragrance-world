import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'

import { PageShell } from '../components/PageShell'
import { ProductCard } from '../components/ProductCard'
import { WhatsAppLink } from '../components/Buttons'
import { buttonClass } from '../lib/buttonStyles'
import { PRODUCTS, SIZES, audienceTitle, type Audience, type SizeMl } from '../data/catalog'
import { COLLECTIONS, getCollection } from '../data/collections'
import { siteConfig } from '../data/config'
import { fcfa, lowestPrice, priceFor } from '../lib/pricing'
import { quickMessage } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'

type SortKey = 'featured' | 'popular' | 'price-asc' | 'price-desc'
const SORT_KEYS: SortKey[] = ['featured', 'popular', 'price-asc', 'price-desc']
const isSortKey = (v: string | null): v is SortKey => SORT_KEYS.includes(v as SortKey)

const audienceShort: Record<Audience, string> = { women: 'For Her', men: 'For Him', unisex: 'Unisex' }

/** Normalise legacy/alias collection params into an audience filter. */
function resolveAudience(collection: string | null, audience: string | null): Audience | 'all' {
  if (audience === 'women' || audience === 'men' || audience === 'unisex') return audience
  if (collection === 'women' || collection === 'for-her') return 'women'
  if (collection === 'men' || collection === 'for-him') return 'men'
  if (collection === 'unisex') return 'unisex'
  return 'all'
}

/** A non-audience collection id, or 'all'. */
function resolveCollection(collection: string | null): string {
  if (!collection) return 'all'
  const c = getCollection(collection)
  return c && c.visible && c.kind !== 'audience' ? c.id : 'all'
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCollection = searchParams.get('collection')
  const rawAudience = searchParams.get('audience')
  const rawSort = searchParams.get('sort')
  const query = searchParams.get('q') ?? ''

  const audience = resolveAudience(rawCollection, rawAudience)
  const coll = resolveCollection(rawCollection)
  const sort: SortKey = isSortKey(rawSort) ? rawSort : 'featured'

  const [size, setSize] = useState<SizeMl | 'any'>('any')
  const [budget, setBudget] = useState<number | 'any'>('any')
  const [sheet, setSheet] = useState(false)

  const updateParams = (mutate: (params: URLSearchParams) => void, replace = false) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        mutate(next)
        return next
      },
      { replace },
    )
  }

  const setAudience = (a: Audience | 'all') => {
    setSize('any')
    setBudget('any')
    updateParams((p) => {
      p.delete('collection')
      if (a === 'all') p.delete('audience')
      else p.set('audience', a)
    })
  }

  const setColl = (c: string) => {
    setSize('any')
    setBudget('any')
    updateParams((p) => {
      p.delete('audience')
      if (c === 'all') p.delete('collection')
      else p.set('collection', c)
    })
  }

  const setQuery = (q: string) =>
    updateParams((p) => {
      if (q) p.set('q', q)
      else p.delete('q')
    }, true)

  const setSort = (s: SortKey) =>
    updateParams((p) => {
      if (s === 'featured') p.delete('sort')
      else p.set('sort', s)
    })

  const activeCount = [coll !== 'all', size !== 'any', budget !== 'any'].filter(Boolean).length
  const anyFilter = activeCount > 0 || audience !== 'all' || query.trim() !== ''
  const reset = () => {
    setSearchParams(new URLSearchParams())
    setSize('any')
    setBudget('any')
  }

  // Lock scroll and allow Escape to close the mobile filter sheet.
  useEffect(() => {
    if (!sheet) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheet(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [sheet])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = PRODUCTS.filter(
      (p) =>
        (audience === 'all' || p.audience === audience) &&
        (coll === 'all' || p.collections.includes(coll)) &&
        (size === 'any' || p.sizes.includes(size)) &&
        (budget === 'any' || lowestPrice(p.sizes) <= budget) &&
        (!q || `${p.name} ${p.family ?? ''} ${p.audience} ${p.collections.join(' ')}`.toLowerCase().includes(q)),
    )
    const by: Record<SortKey, (a: (typeof list)[0], b: (typeof list)[0]) => number> = {
      featured: (a, b) => Number(b.featured) - Number(a.featured) || a.popularity - b.popularity,
      popular: (a, b) => a.popularity - b.popularity,
      'price-asc': (a, b) => lowestPrice(a.sizes) - lowestPrice(b.sizes) || a.name.localeCompare(b.name),
      'price-desc': (a, b) => lowestPrice(b.sizes) - lowestPrice(a.sizes) || a.name.localeCompare(b.name),
    }
    return [...list].sort(by[sort])
  }, [audience, coll, query, sort, size, budget])

  const collName = getCollection(coll)?.name
  const heading = collName ?? (audience === 'all' ? 'All fragrances' : audienceTitle(audience))
  usePageMeta(
    heading,
    `${heading} — 100% undiluted perfume oils from S & N Fragrance World. Filter by size and price, choose your bottle and order on WhatsApp.`,
  )

  const filters = (
    <FilterPanel coll={coll} setColl={setColl} size={size} setSize={setSize} budget={budget} setBudget={setBudget} />
  )

  return (
    <PageShell>
      {/* Header */}
      <section className="border-b border-ink/10 bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 pb-8 pt-12 sm:px-6 lg:px-10 lg:pt-16">
          <h1 className="font-serif text-5xl font-medium leading-none sm:text-6xl">{heading}</h1>
          <p className="mt-4 max-w-xl text-[15px] text-body">
            100% undiluted perfume oils from {fcfa(priceFor(6))}. Choose your size on any fragrance and add it to your
            order.
          </p>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0"
              role="tablist"
              aria-label="Audience"
            >
              {(['all', 'women', 'men', 'unisex'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  role="tab"
                  aria-selected={audience === a}
                  onClick={() => setAudience(a)}
                  className={`h-10 shrink-0 px-4 text-[12px] font-medium uppercase tracking-[0.14em] transition-colors duration-150 ${
                    audience === a ? 'bg-ink text-ivory' : 'text-body hover:bg-ink/5'
                  }`}
                >
                  {a === 'all' ? 'All' : audienceShort[a]}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <label className="relative flex h-11 flex-1 items-center border border-ink/15 bg-ivory lg:w-80 lg:flex-none">
                <Search className="ml-3 size-4 text-muted" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search fragrances"
                  aria-label="Search fragrances"
                  className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-muted"
                />
                {query && (
                  <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="mr-2 p-1">
                    <X className="size-4 text-muted" aria-hidden />
                  </button>
                )}
              </label>
              <button
                type="button"
                onClick={() => setSheet(true)}
                className="flex h-11 items-center gap-2 border border-ink/15 bg-ivory px-4 text-[12px] font-medium uppercase tracking-[0.14em] lg:hidden"
              >
                <SlidersHorizontal className="size-4" aria-hidden />
                Filter{activeCount > 0 ? ` (${activeCount})` : ''}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[220px_1fr] lg:gap-12 lg:px-10 lg:py-14">
        <aside className="hidden lg:block">{filters}</aside>

        <div className="min-w-0">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted" aria-live="polite">
              {results.length} fragrance{results.length === 1 ? '' : 's'}
              {results.length !== PRODUCTS.length && (
                <>
                  {' '}
                  <button
                    type="button"
                    onClick={reset}
                    className="ml-2 text-xs uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:text-gold-deep"
                  >
                    Clear filters
                  </button>
                </>
              )}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="hidden text-muted sm:inline">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort fragrances"
                className="h-10 border border-ink/15 bg-ivory px-3 text-sm outline-none focus:border-ink"
              >
                <option value="featured">Featured</option>
                <option value="popular">Most popular</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>

          {results.length === 0 ? (
            <div className="border border-ink/10 bg-cream px-6 py-16 text-center">
              <p className="font-serif text-3xl">No fragrances match</p>
              <p className="mx-auto mt-3 max-w-md text-[15px] text-body">
                Try a different search or clear your filters — or ask us on WhatsApp and we will suggest a few scents.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={reset}
                  className="h-11 border border-ink/25 px-6 text-[12px] font-medium uppercase tracking-[0.14em] hover:border-ink"
                >
                  Clear filters
                </button>
                <WhatsAppLink href={quickMessage('Could you help me choose a fragrance?')}>Ask for advice</WhatsAppLink>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 xl:grid-cols-3">
              {results.map((p) => (
                <div key={p.id}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 grid gap-6 border border-ink/10 bg-cream p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">Not on the shelf?</p>
              <p className="mt-2 font-serif text-3xl leading-tight">Request a custom blend.</p>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-body">
                We also prepare custom blends on request in 30ml and 50ml. Tell us what you love and we will confirm the
                details on WhatsApp.
              </p>
            </div>
            <Link to="/custom-blends" className={buttonClass('ink', 'md')}>
              Start a request
            </Link>
          </div>

          {!anyFilter && (
            <p className="mt-10 border-t border-ink/10 pt-6 text-xs leading-relaxed text-muted">
              {siteConfig.catalogueNotice}
            </p>
          )}
        </div>
      </section>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {sheet && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
            <motion.div
              className="absolute inset-0 bg-ink/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSheet(false)}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 max-h-[85%] overflow-y-auto bg-ivory px-5 pb-6 pt-5"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-serif text-2xl">Filter</h2>
                <button type="button" aria-label="Close filters" onClick={() => setSheet(false)} className="-mr-2 p-2">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              {filters}
              <div className="sticky bottom-0 mt-6 flex gap-3 bg-ivory pt-3">
                <button
                  type="button"
                  onClick={reset}
                  className="h-12 flex-1 border border-ink/25 text-[12px] uppercase tracking-[0.14em]"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setSheet(false)}
                  className="h-12 flex-[2] bg-ink text-[12px] font-medium uppercase tracking-[0.14em] text-ivory"
                >
                  Show {results.length}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}

function FilterPanel({
  coll,
  setColl,
  size,
  setSize,
  budget,
  setBudget,
}: {
  coll: string
  setColl: (c: string) => void
  size: SizeMl | 'any'
  setSize: (s: SizeMl | 'any') => void
  budget: number | 'any'
  setBudget: (b: number | 'any') => void
}) {
  const curated = COLLECTIONS.filter((c) => c.visible && c.kind !== 'audience')
  const budgets = [...new Set(SIZES.map((s) => priceFor(s.ml)))].sort((a, b) => a - b)
  return (
    <div className="space-y-9">
      <Group title="Collection">
        <Option on={coll === 'all'} onClick={() => setColl('all')}>
          Everything
        </Option>
        {curated.map((c) => (
          <Option key={c.id} on={coll === c.id} onClick={() => setColl(c.id)}>
            {c.name}
          </Option>
        ))}
      </Group>
      <Group title="Bottle size">
        <div className="flex flex-wrap gap-1.5">
          {(['any', ...SIZES.map((s) => s.ml)] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={`h-9 min-w-12 border px-3 text-[13px] transition-colors duration-150 ${
                size === s ? 'border-ink bg-ink text-ivory' : 'border-ink/15 hover:border-ink/50'
              }`}
            >
              {s === 'any' ? 'Any' : `${s}ml`}
            </button>
          ))}
        </div>
      </Group>
      <Group title="Price per bottle">
        <Option on={budget === 'any'} onClick={() => setBudget('any')}>
          Any price
        </Option>
        {budgets.map((b) => (
          <Option key={b} on={budget === b} onClick={() => setBudget(b)}>
            Up to {fcfa(b)}
          </Option>
        ))}
      </Group>
    </div>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">{title}</legend>
      <div className="flex flex-col items-start gap-0.5">{children}</div>
    </fieldset>
  )
}

function Option({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`py-1.5 text-left text-[15px] transition-colors duration-150 ${
        on ? 'font-medium text-ink underline underline-offset-4' : 'text-body hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}
