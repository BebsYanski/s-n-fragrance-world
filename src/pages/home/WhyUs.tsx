import { Reveal } from '../../components/Reveal'
import { siteConfig } from '../../data/config'
import { fcfa } from '../../lib/pricing'

export function WhyUs() {
  const [buea, out] = siteConfig.delivery.zones
  const points = [
    {
      title: '100% undiluted oils',
      body: 'Every bottle is filled with pure perfume oil, bottled in Cameroon for long-lasting fragrance at a great value.',
    },
    {
      title: 'Variety',
      body: 'Six bottle sizes and scents for her, for him and for everyone — choose what suits you.',
    },
    {
      title: 'Convenient ordering',
      body: 'Build your order here and send it to us on WhatsApp. We confirm availability before you pay.',
    },
    {
      title: 'Nationwide delivery',
      body: `Delivery in Buea for ${fcfa(buea.fee)}, and anywhere in Cameroon for ${fcfa(out.fee)} through recognised transport agencies — on Saturdays.`,
    },
  ]
  return (
    <section className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
        <h2 className="max-w-xl font-serif text-4xl font-medium leading-tight sm:text-5xl">
          Why choose <span className="italic text-gold">S &amp; N?</span>
        </h2>
        <div className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.05}
              className={`border-t border-ivory/15 pt-6 sm:pr-8 lg:border-l lg:border-t-0 lg:px-8 lg:pt-0 ${
                i === 0 ? 'lg:border-l-0 lg:pl-0' : ''
              }`}
            >
              <h3 className="font-serif text-[28px] leading-tight text-gold-soft">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
