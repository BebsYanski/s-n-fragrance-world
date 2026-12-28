import { Link } from 'react-router-dom'
import { Reveal } from '../../components/Reveal'
import { WhatsAppLink } from '../../components/Buttons'
import { buttonClass } from '../../lib/buttonStyles'
import { IMAGES } from '../../data/images'
import { fcfa } from '../../lib/pricing'
import { quickMessage } from '../../lib/whatsapp'

export function WholesaleTeaser() {
  return (
    <section className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-2">
        <Reveal className="flex items-center justify-center bg-ink-2 px-5 py-12 sm:px-8 lg:py-16">
          <img
            src={IMAGES.wholesale.starterKit}
            alt="S & N Fragrance World Oil Perfume Starter Kit flyer with Bronze, Silver and Gold packages"
            loading="lazy"
            decoding="async"
            className="w-full max-w-[360px] border border-gold/20 object-contain"
          />
        </Reveal>

        <Reveal className="px-5 py-16 sm:px-6 lg:px-10 lg:py-24" delay={0.05}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">Wholesale &amp; resellers</p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.05] sm:text-5xl">
            Want to sell
            <span className="block italic text-gold-soft">S &amp; N?</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/75">
            Stock our perfume oils in your shop, salon or online store. Wholesale prices start at 12 bottles, and
            complete reseller starter kits come with suggested resale prices.
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-ivory/15 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">Wholesale from</dt>
              <dd className="mt-1 text-ivory">12 bottles</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">Starter kits from</dt>
              <dd className="mt-1 text-ivory">{fcfa(50000)}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">Delivery</dt>
              <dd className="mt-1 text-ivory">Nationwide</dd>
            </div>
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/wholesale" className={buttonClass('gold', 'lg')}>
              Wholesale &amp; starter kits
            </Link>
            <WhatsAppLink
              href={quickMessage("I'm interested in wholesale perfume oil or a starter kit.")}
              variant="outline-light"
              size="lg"
            >
              Order a starter kit
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
