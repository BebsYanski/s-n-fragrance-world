import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { buttonClass } from '../../lib/buttonStyles'
import { IMAGES } from '../../data/images'
import { siteConfig } from '../../data/config'
import { fcfa, lowestPrice } from '../../lib/pricing'

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay: d, ease: [0.23, 1, 0.32, 1] as const },
        }
  const from = lowestPrice([6, 10, 15, 20, 30, 50])

  return (
    <section className="bg-ink text-ivory">
      <div className="grid lg:grid-cols-2">
        {/* Left column aligns with the site's 1320px container on wide screens;
            the photograph runs full-bleed to the right edge. */}
        <div className="flex flex-col justify-between gap-12 px-5 pb-12 pt-14 sm:px-6 lg:py-16 lg:pl-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))] lg:pr-12 lg:pt-20">
          <div className="max-w-xl">
            <motion.p {...rise(0)} className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
              {siteConfig.name} · {siteConfig.location}
            </motion.p>
            <motion.h1
              {...rise(0.05)}
              className="mt-6 font-serif text-[44px] font-medium leading-[1.02] sm:text-6xl xl:text-[76px]"
            >
              Wear your presence.
              <span className="block italic text-gold-soft">Leave your impression.</span>
            </motion.h1>
            <motion.p {...rise(0.1)} className="mt-6 max-w-md text-base leading-relaxed text-ivory/80 sm:text-lg">
              100% undiluted perfume oils, bottled in Cameroon and made for everyday luxury. Discover fragrances that
              express your personality, lift your confidence and make every moment memorable.
            </motion.p>
            <motion.div {...rise(0.15)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/collections" className={buttonClass('gold', 'lg')}>
                Explore our collection
              </Link>
              <Link to="/shop?sort=popular" className={buttonClass('outline-light', 'lg')}>
                Shop bestsellers
              </Link>
            </motion.div>
          </div>

          <div className="border-t border-ivory/15 pt-6">
            <p className="font-serif text-xl italic text-ivory/85">“{siteConfig.statement}”</p>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              <Fact label="Bottles from" value={fcfa(from)} />
              <Fact label="Sizes" value="6ml – 50ml" />
              <Fact label="Delivery" value="Across Cameroon" />
              <Fact label="Order on" value="WhatsApp" />
            </dl>
          </div>
        </div>

        <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[680px]">
          <motion.img
            src={IMAGES.hero}
            alt="Three 50ml S & N Fragrance World textured glass perfume oil bottles with gold caps on a wooden table"
            className="absolute inset-0 size-full object-cover"
            decoding="async"
            initial={reduce ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/10 lg:to-transparent"
            aria-hidden
          />
        </div>
      </div>
    </section>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">{label}</dt>
      <dd className="mt-1 text-ivory">{value}</dd>
    </div>
  )
}
