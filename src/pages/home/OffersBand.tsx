import { Link } from 'react-router-dom'
import { Reveal } from '../../components/Reveal'
import { buttonClass } from '../../lib/buttonStyles'
import { IMAGES } from '../../data/images'
import { MULTI_BUY } from '../../data/catalog'
import { daysLeft, fcfa, featuredPromotion, formatRange, priceFor } from '../../lib/pricing'

export function OffersBand() {
  const promo = featuredPromotion()
  const left = promo ? daysLeft(promo) : 0

  return (
    <section className="bg-ink-2 text-ivory">
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden bg-ink-2 lg:order-2 lg:min-h-[640px]">
          {promo ? (
            <img
              src={promo.image}
              alt="S & N Fragrance World One-Year Anniversary sale flyer with bundle offers for 12 to 20 December 2026"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-contain p-4 sm:p-8 lg:p-10"
            />
          ) : (
            <img
              src={IMAGES.craft}
              alt="A gold-capped S & N perfume oil bottle beside pink roses on a mirrored stand"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          )}
        </div>

        <Reveal className="px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
          <h2 className="font-serif text-4xl font-medium leading-[1.05] sm:text-5xl">
            A little luxury.
            <span className="block italic text-gold">A lot more value.</span>
          </h2>

          {promo ? (
            <div className="mt-10 border border-gold/40 p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                {formatRange(promo.startDate, promo.endDate)} ·{' '}
                {left === 0 ? 'Last day' : `${left} day${left === 1 ? '' : 's'} left`}
              </p>
              <h3 className="mt-3 font-serif text-3xl leading-tight">{promo.title}</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {promo.deals.map((d) => (
                  <div key={d.title} className="border-t border-ivory/15 pt-4">
                    <p className="text-sm text-ivory/70">{d.title}</p>
                    <p className="mt-1 font-serif text-3xl text-gold-soft">{d.price > 0 ? fcfa(d.price) : 'Free'}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ivory/60">{d.valueNote}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-6 max-w-md text-ivory/70">
              Limited-time bundles, seasonal and anniversary offers appear here while they run. Our everyday multi-buys
              below are always available.
            </p>
          )}

          <div className="mt-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-ivory/55">Every day — mix any fragrances</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {MULTI_BUY.map((m) => (
                <li key={m.ml}>
                  <p className="text-sm text-ivory">
                    {m.quantity} × {m.ml}ml
                  </p>
                  <p className="font-medium tabular-nums text-gold-soft">{fcfa(m.price)}</p>
                  <p className="text-[11px] tabular-nums text-ivory/60 line-through">
                    {fcfa(priceFor(m.ml) * m.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <Link to="/offers" className={`${buttonClass('gold', 'lg')} mt-10`}>
            See all offers
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
