import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../../components/Reveal'
import { IMAGES } from '../../data/images'
import { AUDIENCES, PRODUCTS } from '../../data/catalog'
import { shopAudienceHref } from '../../lib/navigation'

export function Welcome() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-32">
        <Reveal className="lg:col-span-5">
          <img
            src={IMAGES.welcome}
            alt="A 50ml Custom Blend S & N perfume oil bottle on a mirrored stand beside pink roses and a green S & N gift bag"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
          <h2 className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">
            A fragrance for <em className="text-gold-deep">every you.</em>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-body">
            At S &amp; N Fragrance World, we believe fragrance is more than just a scent. It is an expression of
            personality, confidence and individuality. Discover beautiful perfume oils for different moods, occasions
            and personal styles.
          </p>

          <ul className="mt-10 border-t border-ink/10">
            {AUDIENCES.map((a) => {
              const n = PRODUCTS.filter((p) => p.audience === a.id).length
              return (
                <li key={a.id} className="border-b border-ink/10">
                  <Link
                    to={shopAudienceHref(a.id)}
                    className="group flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="font-serif text-2xl sm:text-3xl">{a.label}</span>
                    <span className="flex items-center gap-4 text-sm text-muted">
                      {n} scents
                      <ArrowRight
                        className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
