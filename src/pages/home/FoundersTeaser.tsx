import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../../components/Reveal'
import { FOUNDERS } from '../../data/founders'

export function FoundersTeaser() {
  return (
    <section className="border-t border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-24">
        <Reveal className="lg:col-span-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Meet the team</p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.05] sm:text-5xl">
            The people behind
            <span className="block italic text-gold-deep">S &amp; N.</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-body">
            A founder and a business partner building a fragrance brand on trust, transparency and a shared love of
            scent.
          </p>
          <Link
            to="/about#team"
            className="group mt-8 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] underline underline-offset-[6px]"
          >
            Meet the team
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {FOUNDERS.map((person) => (
              <figure key={person.id}>
                <img
                  src={person.image}
                  alt={person.alt}
                  width={person.imageWidth}
                  height={person.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="mt-3">
                  <span className="block font-serif text-xl leading-tight sm:text-2xl">{person.name}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-gold-deep">
                    {person.role}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
