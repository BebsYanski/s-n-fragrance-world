import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../../components/Reveal'
import { buttonClass } from '../../lib/buttonStyles'
import { IMAGES } from '../../data/images'

export function CustomBlendsTeaser() {
  return (
    <section className="border-y border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-24">
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <img
            src={IMAGES.craft}
            alt="A gold-capped S & N perfume oil bottle beside pink roses on a mirrored stand"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <Reveal className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7" delay={0.05}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">
            Custom blends · On request
          </p>
          <h2 className="mt-4 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl">
            Something <span className="italic text-gold-deep">unmistakably you.</span>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-body">
            Is there a scent you have in mind that isn't on our shelf? Tell us the notes you love, the occasion and
            whether you would like a 30ml or 50ml bottle. We'll take it from there on WhatsApp and confirm the blend,
            price and availability with you before you pay.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/custom-blends" className={buttonClass('ink', 'lg')}>
              Request a custom blend
            </Link>
            <Link
              to="/custom-blends"
              className="group inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-ink underline underline-offset-[6px]"
            >
              See how it works
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
