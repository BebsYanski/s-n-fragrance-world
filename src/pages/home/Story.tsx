import { Link } from 'react-router-dom'
import { Reveal } from '../../components/Reveal'
import { IMAGES } from '../../data/images'

export function Story() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-32">
        <Reveal className="lg:col-span-6">
          <h2 className="font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
            The art of
            <span className="block italic text-gold-deep">smelling good.</span>
          </h2>
          <div className="mt-8 max-w-lg space-y-5 text-[17px] leading-relaxed text-body">
            <p>
              A beautiful fragrance shouldn't be kept for special occasions or reserved for a few. We started S &amp; N
              Fragrance World to make scent something you can enjoy every day — chosen for how it makes you feel, and
              priced so you can.
            </p>
            <p>
              Our 100% undiluted perfume oils are bottled in Cameroon, in sizes that let you discover something new or
              commit to a signature. Whatever your mood, your style or your plans for the evening, there is a scent that
              says it for you.
            </p>
          </div>
          <Link
            to="/about"
            className="mt-8 inline-block text-[12px] font-medium uppercase tracking-[0.16em] underline underline-offset-[6px]"
          >
            Read our story
          </Link>
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.05}>
          <img
            src={IMAGES.story}
            alt="Two S & N Fragrance World perfume oil bottles — Pink Chiffon and a Custom Blend — held in hand"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
      </div>
    </section>
  )
}
