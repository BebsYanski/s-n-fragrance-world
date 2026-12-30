import { Link } from 'react-router-dom'

import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { buttonClass } from '../lib/buttonStyles'
import { IMAGES } from '../data/images'
import { FOUNDERS } from '../data/founders'
import { siteConfig } from '../data/config'
import { usePageMeta } from '../lib/seo'

/** Editable copy grounded in the business's own material and supplied founder writeups. */
const SECTIONS = [
  {
    title: 'Our story',
    body: [
      'S & N Fragrance World was founded on 12 December 2025 with a simple belief: everyone deserves to smell wonderful, and finding your scent should be a pleasure rather than a luxury out of reach.',
      'From Buea, we are an online fragrance boutique sharing scents for women, for men and for everyone in between — in bottle sizes that let you try something new or settle into a favourite.',
    ],
  },
  {
    title: 'Our philosophy',
    body: [
      'Fragrance is personal. It is the first thing people notice and the last thing they remember. We think of each scent as a way to express who you are — your confidence, your warmth, your mood that day.',
    ],
  },
  {
    title: 'Our commitment to you',
    body: [
      'Clear prices, in every size. An honest ordering process: you choose, we confirm availability on WhatsApp, and only then do you pay.',
      'Delivery in Buea and across Cameroon on Saturdays, with our delivery terms set out plainly so you always know what to expect.',
    ],
  },
  {
    title: 'Our approach to fragrance',
    body: [
      'We work with 100% undiluted perfume oils, bottled in Cameroon and worn close to the skin. Smaller bottles make it easy to discover; larger ones are there for the scent you reach for every day. We also prepare custom blends on request in 30ml and 50ml.',
      'For shop owners, salons and online sellers, we supply perfume oils wholesale and offer Bronze, Silver and Gold reseller starter kits.',
      'If you are unsure, tell us what you like on WhatsApp and we will help you choose.',
    ],
  },
  {
    title: 'Our vision',
    body: [
      'To become a fragrance name people across Cameroon — and one day beyond — recognise and trust: stylish, welcoming, and always worth coming back to. Creating memories that last.',
    ],
  },
]

export default function AboutUs() {
  usePageMeta(
    'About Us & Meet the Founders',
    'Meet the founder and partner behind S & N Fragrance World, an online perfume-oil boutique founded in Buea, Cameroon on 12 December 2025.',
  )

  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">About {siteConfig.name}</p>
          <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-[80px]">
            More than fragrance.
            <span className="block italic text-gold-deep">It's your signature.</span>
          </h1>
        </div>
        <p className="text-[17px] leading-relaxed text-body lg:col-span-4 lg:col-start-9">
          We're an online fragrance boutique based in {siteConfig.location}, here to make shopping for scent enjoyable,
          accessible and convenient — wherever in Cameroon you are.
        </p>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
        <img
          src={IMAGES.aboutWide}
          alt="A collection of S & N Fragrance World roll-on perfume oil bottles arranged on a mirrored stand"
          className="aspect-[16/10] w-full object-cover object-[50%_40%] sm:aspect-[21/9]"
        />
      </div>

      <section id="team" className="scroll-mt-24 bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Meet the team</p>
            <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h2 className="font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:col-span-7">
                The people behind
                <span className="block italic text-gold-deep">S &amp; N Fragrance World.</span>
              </h2>
              <p className="text-[17px] leading-relaxed text-body lg:col-span-4 lg:col-start-9">
                A shared passion for fragrance, and a commitment to building a brand customers can trust.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
            {FOUNDERS.map((person, index) => {
              const imageOnRight = index % 2 === 1
              return (
                <Reveal key={person.id} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                  <div className={`lg:col-span-5 ${imageOnRight ? 'lg:order-2 lg:col-start-8' : ''}`}>
                    <img
                      src={person.image}
                      alt={person.alt}
                      width={person.imageWidth}
                      height={person.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <div className={`lg:col-span-6 ${imageOnRight ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">{person.role}</p>
                    <h3 className="mt-3 font-serif text-4xl font-medium leading-tight sm:text-5xl">{person.name}</h3>

                    {person.stats && (
                      <dl className="mt-7 grid gap-5 border-y border-ink/15 py-6 sm:grid-cols-3">
                        {person.stats.map((stat) => (
                          <div key={stat.label}>
                            <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">{stat.label}</dt>
                            <dd className="mt-1 font-serif text-2xl leading-tight text-gold-deep">{stat.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-body">
                      {person.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
        {SECTIONS.map((s, i) => (
          <Reveal
            key={s.title}
            className={`grid gap-6 border-t border-ink/10 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16 ${
              i === SECTIONS.length - 1 ? 'border-b' : ''
            }`}
          >
            <h2 className="font-serif text-4xl font-medium leading-tight lg:col-span-4">{s.title}</h2>
            <div className="space-y-4 text-[17px] leading-relaxed text-body lg:col-span-7 lg:col-start-6">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        ))}
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
          <img
            src={IMAGES.story}
            alt="Two S & N Fragrance World perfume oil bottles — Pink Chiffon and a Custom Blend — held in hand"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
          />
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">From our hands to yours</p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              100% undiluted perfume oils, bottled in Cameroon.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ivory/75">
              Every S &amp; N bottle is filled with undiluted perfume oil and labelled by us. Alongside our catalogue we
              also prepare custom blends on request in 30ml and 50ml —{' '}
              <Link
                to="/custom-blends"
                className="text-gold-soft underline underline-offset-4 transition-colors duration-150 hover:text-gold"
              >
                send us your preferences
              </Link>{' '}
              or ask us on WhatsApp.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/shop" className={buttonClass('gold', 'lg')}>
                Find your fragrance
              </Link>
              <Link to="/custom-blends" className={buttonClass('outline-light', 'lg')}>
                Request a custom blend
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
