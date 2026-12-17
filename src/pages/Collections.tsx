import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { PageShell } from '../components/PageShell'
import { CollectionCard } from '../components/CollectionCard'
import { Reveal } from '../components/Reveal'
import { COLLECTIONS, collectionHref, type Collection } from '../data/collections'
import { productsInCollection } from '../data/catalog'
import { usePageMeta } from '../lib/seo'

function count(c: Collection) {
  return productsInCollection(c.id).length
}

function label(c: Collection) {
  const n = count(c)
  return n > 0 ? `${n} fragrance${n === 1 ? '' : 's'}` : 'Being curated'
}

export default function Collections() {
  usePageMeta(
    'Collections',
    'Discover S & N Fragrance World perfume oils by mood, personality and occasion — for her, for him, unisex, everyday wear, special occasions and gifts.',
  )
  const visible = COLLECTIONS.filter((c) => c.visible && count(c) > 0)
  const audience = visible.filter((c) => c.kind === 'audience')
  const moods = visible.filter((c) => c.kind === 'mood')
  const occasions = visible.filter((c) => c.kind === 'occasion')

  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-5 pb-12 pt-14 sm:px-6 lg:px-10 lg:pb-16 lg:pt-20">
        <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
          Discover by mood, personality <span className="italic text-gold-deep">and occasion.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-body">
          Start with who you are shopping for, how you want to feel, or where you are going. Each collection gathers the
          fragrances we've chosen for it.
        </p>
      </section>

      {/* Who it's for */}
      {audience.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-6 lg:px-10 lg:pb-28">
          <h2 className="mb-8 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Who it's for</h2>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.05}>
                <CollectionCard collection={c} aspect="aspect-[3/4]" />
                <p className="mt-3 text-[15px] leading-relaxed text-body">{c.description}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gold-deep">{label(c)}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* By mood */}
      {moods.length > 0 && (
        <section className="bg-ink text-ivory">
          <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
            <h2 className="font-serif text-4xl font-medium sm:text-5xl">By mood</h2>
            <p className="mt-3 max-w-lg text-ivory/65">How do you want to feel when you walk into the room?</p>
            <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
              {moods.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.05}>
                  <Link to={collectionHref(c)} className="group block w-full text-left">
                    <div className="aspect-[3/4] overflow-hidden bg-ink-3">
                      <img
                        src={c.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-gold">{c.line}</p>
                    <h3 className="mt-2 font-serif text-3xl">{c.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ivory/70">{c.description}</p>
                    <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ivory/80">
                      {label(c)}
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* By occasion */}
      {occasions.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
          <h2 className="font-serif text-4xl font-medium sm:text-5xl">By occasion</h2>
          <ul className="mt-10 border-t border-ink/10">
            {occasions.map((c) => (
              <li key={c.id} className="border-b border-ink/10">
                <Link
                  to={collectionHref(c)}
                  className="group grid w-full grid-cols-[88px_1fr] items-center gap-5 py-6 text-left sm:grid-cols-[140px_1fr_auto] sm:gap-8"
                >
                  <div className="aspect-square overflow-hidden bg-sand">
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{c.name}</h3>
                    <p className="mt-1 text-[15px] text-body">{c.description}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.16em] text-gold-deep sm:hidden">{label(c)}</p>
                  </div>
                  <span className="hidden items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted sm:flex">
                    {label(c)}
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  )
}
