import { Link } from 'react-router-dom'
import { Reveal } from '../../components/Reveal'
import { buttonClass } from '../../lib/buttonStyles'
import { IMAGES } from '../../data/images'

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      <img
        src={IMAGES.gallery[4].src}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover opacity-30"
      />
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center sm:px-6 lg:py-36">
        <h2 className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
          Your signature scent
          <span className="block italic text-gold-soft">is waiting.</span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/80">
          Explore our collection and discover a fragrance that feels uniquely yours.
        </p>
        <Link to="/shop" className={`${buttonClass('gold', 'lg')} mt-10`}>
          Find your fragrance
        </Link>
      </Reveal>
    </section>
  )
}
