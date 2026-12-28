import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

import { PageShell } from '../components/PageShell'
import { buttonClass } from '../lib/buttonStyles'
import { MULTI_BUY, SIZES, type SizeMl } from '../data/catalog'
import { fcfa, formatDate, priceFor, upcomingPrice } from '../lib/pricing'
import { usePageMeta } from '../lib/seo'

export default function SizesPrices() {
  usePageMeta(
    'Sizes & Prices',
    'S & N Fragrance World perfume oil sizes and prices: 6ml from 2,000 FCFA, 10ml 3,000 FCFA, 15ml 4,000 FCFA, 20ml 5,000 FCFA, 30ml 8,000 FCFA and 50ml 13,000 FCFA, with everyday multi-buy savings.',
  )
  const [ml, setMl] = useState<SizeMl>(20)
  const size = SIZES.find((s) => s.ml === ml) ?? SIZES[0]
  const deal = MULTI_BUY.find((m) => m.ml === ml)
  const price = priceFor(ml)
  const changes = SIZES.map((s) => ({ ml: s.ml, next: upcomingPrice(s.ml) })).filter((x) => x.next)

  return (
    <PageShell>
      {/* Visual selector */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-14 sm:px-6 lg:px-10 lg:pt-20">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:col-span-7 lg:text-7xl">
              Find your <span className="italic text-gold">size.</span>
            </h1>
            <p className="max-w-md text-[16px] leading-relaxed text-ivory/70 lg:col-span-5">
              Every fragrance is a 100% undiluted perfume oil, poured into the bottle you choose. Start small to
              discover, or go larger for the scent you wear every day.
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Bottle sizes"
            className="mt-14 grid grid-cols-6 items-end gap-1 border-b border-ivory/15 sm:gap-4 lg:gap-8"
          >
            {SIZES.map((s) => {
              const on = s.ml === ml
              return (
                <button
                  key={s.ml}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setMl(s.ml)}
                  className="group flex flex-col items-center pb-4"
                >
                  <svg
                    viewBox="0 0 60 120"
                    className="w-full max-w-[90px] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1"
                    style={{ height: `${Math.round(70 + s.scale * 150)}px` }}
                    preserveAspectRatio="xMidYMax meet"
                    aria-hidden
                  >
                    <rect x="20" y="0" width="20" height="22" rx="2" fill={on ? '#cfae74' : '#6e6150'} />
                    <rect x="23" y="22" width="14" height="6" fill={on ? '#e4cfa4' : '#4a4034'} />
                    <rect
                      x="4"
                      y="28"
                      width="52"
                      height="92"
                      rx="6"
                      fill={on ? 'rgba(207,174,116,0.28)' : 'rgba(251,248,242,0.06)'}
                      stroke={on ? '#cfae74' : 'rgba(251,248,242,0.3)'}
                      strokeWidth="1.2"
                    />
                    <rect x="5" y="58" width="50" height="61" rx="5" fill={on ? '#cfae74' : 'rgba(207,174,116,0.18)'} />
                  </svg>
                  <span className={`mt-3 text-sm font-medium sm:text-base ${on ? 'text-gold' : 'text-ivory/80'}`}>
                    {s.ml}ml
                  </span>
                  <span className="hidden text-xs tabular-nums text-ivory/55 sm:block">{fcfa(priceFor(s.ml))}</span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={ml}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold">{size.hint}</p>
                <p className="mt-2 font-serif text-5xl tabular-nums">
                  {ml}ml · {fcfa(price)}
                </p>
                <p className="mt-2 text-sm text-ivory/60">
                  {Math.round(price / ml).toLocaleString('en-US')} FCFA per ml
                  {deal ? ` · Multi-buy: ${deal.quantity} for ${fcfa(deal.price)}` : ''}
                </p>
              </div>
              <Link to="/shop" className={buttonClass('gold', 'lg')}>
                Choose a fragrance
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Comparison table */}
      <section className="mx-auto max-w-[1100px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
        <h2 className="font-serif text-4xl font-medium">Compare sizes</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left">
            <thead>
              <tr className="border-b border-ink/15 text-[11px] uppercase tracking-[0.18em] text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Size
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Price
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Per ml
                </th>
                <th scope="col" className="py-3 font-medium">
                  Multi-buy
                </th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map((s) => {
                const p = priceFor(s.ml)
                const m = MULTI_BUY.find((x) => x.ml === s.ml)
                const on = s.ml === ml
                return (
                  <tr
                    key={s.ml}
                    onClick={() => setMl(s.ml)}
                    className={`cursor-pointer border-b border-ink/10 transition-colors duration-150 ${
                      on ? 'bg-cream' : 'hover:bg-cream/60'
                    }`}
                  >
                    <td className="py-4 pr-4 font-serif text-2xl">
                      <button
                        type="button"
                        onClick={() => setMl(s.ml)}
                        aria-pressed={on}
                        className="inline-flex items-center gap-2 text-left"
                      >
                        {s.ml}ml
                        {on && (
                          <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold-deep">
                            Selected
                          </span>
                        )}
                      </button>
                    </td>
                    <td className="py-4 pr-4 font-medium tabular-nums">{fcfa(p)}</td>
                    <td className="py-4 pr-4 tabular-nums text-body">
                      {Math.round(p / s.ml).toLocaleString('en-US')} FCFA
                    </td>
                    <td className="py-4 text-body">
                      {m ? (
                        <>
                          {m.quantity} for <span className="font-medium text-ink">{fcfa(m.price)}</span>
                          <span className="ml-2 text-xs text-gold-deep">save {fcfa(p * m.quantity - m.price)}</span>
                        </>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-8 text-[15px] leading-relaxed text-body md:grid-cols-2">
          <p>
            <span className="font-medium text-ink">Prices are per bottle, in FCFA.</span> Bottles are filled with 100%
            undiluted perfume oil and bottled in Cameroon. If a size is out of stock, we confirm availability on
            WhatsApp before you pay.
          </p>
          <p>
            <span className="font-medium text-ink">Multi-buy prices apply automatically.</span> Mix any fragrances in
            the same size — your order total shows the saving. Buying in larger quantities or to resell?{' '}
            <Link to="/wholesale" className="font-medium text-ink underline underline-offset-4 hover:text-gold-deep">
              See wholesale &amp; starter kits
            </Link>
            .
          </p>
          {changes.map((c) => (
            <p key={c.ml}>
              <span className="font-medium text-ink">Price update:</span> {c.ml}ml bottles will be {fcfa(c.next!.price)}{' '}
              from {formatDate(c.next!.from)}.
            </p>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
