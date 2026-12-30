import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Check, Copy, Tag } from 'lucide-react'

import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { WhatsAppLink } from '../components/Buttons'
import { buttonClass } from '../lib/buttonStyles'
import { MULTI_BUY } from '../data/catalog'
import { IMAGES } from '../data/images'
import type { Promotion } from '../data/promotions'
import { daysLeft, fcfa, formatDate, formatRange, livePromotions, priceFor, promoStatus } from '../lib/pricing'
import { featuredVisitorDiscount } from '../lib/discounts'
import { offer, useOffer } from '../lib/offerStore'
import { quickMessage } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'

function left(p: Promotion) {
  const d = daysLeft(p)
  return d === 0 ? 'Ends today' : `${d} day${d === 1 ? '' : 's'} left`
}

function claim(p: Promotion) {
  return quickMessage(`I would like to take up the "${p.title}" offer (${p.deals.map((d) => d.title).join(' / ')}).`)
}

export default function SpecialOffers() {
  usePageMeta(
    'Special Offers',
    'Current special offers and everyday multi-buy savings from S & N Fragrance World — mix any fragrances in the same size and save.',
  )
  // Expired promotions are never returned.
  const live = livePromotions()
  const [lead, ...rest] = live
  const leadActive = lead && promoStatus(lead) === 'active'
  const visitorOffer = featuredVisitorDiscount()

  return (
    <PageShell>
      {/* Featured promotion */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        {/* Desktop: artwork fills the right half. On mobile the artwork is shown
            inline below the heading so text never sits on top of the flyer. */}
        <img
          src={lead?.image ?? IMAGES.craft}
          alt=""
          className={`absolute inset-y-0 right-0 -z-10 hidden h-full w-1/2 lg:block ${
            lead ? 'object-contain object-right p-8' : 'object-cover'
          }`}
        />
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="max-w-xl">
            <h1 className="font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
              A little luxury.
              <span className="block italic text-gold">A lot more value.</span>
            </h1>
            {lead && (
              <img
                src={lead.image}
                alt={`${lead.title} — S & N Fragrance World promotion for ${formatRange(lead.startDate, lead.endDate)}`}
                className="mt-8 block w-full bg-ink-2 lg:hidden"
              />
            )}
            {lead ? (
              <div className="mt-8 lg:mt-10">
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold">
                  <CalendarDays className="size-3.5" aria-hidden />
                  {formatRange(lead.startDate, lead.endDate)}
                  {leadActive ? ` · ${left(lead)}` : ' · Coming soon'}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{lead.title}</h2>
                <p className="mt-3 text-ivory/75">{lead.description}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {lead.deals.map((d) => (
                    <div key={d.title} className="border-t border-gold/40 pt-4">
                      <p className="text-sm text-ivory/75">{d.title}</p>
                      <p className="mt-1 font-serif text-4xl text-gold-soft">{d.price > 0 ? fcfa(d.price) : 'Free'}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/60">{d.valueNote}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-ivory/55">{lead.terms.join(' ')}</p>
                {leadActive && (
                  <WhatsAppLink href={claim(lead)} size="lg" className="mt-8">
                    Claim on WhatsApp
                  </WhatsAppLink>
                )}
              </div>
            ) : (
              <p className="mt-8 text-lg text-ivory/75">
                There are no featured sales running today. Our everyday multi-buy prices apply every day
                {visitorOffer ? ', and the website visitor offer is below.' : '.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {visitorOffer && <WebsiteOfferSection campaign={visitorOffer} />}

      {/* Other promotions */}
      {rest.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
          <h2 className="font-serif text-4xl font-medium">More offers</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05} className="h-full">
                <OfferCard promo={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Everyday multi-buy */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-serif text-4xl font-medium sm:text-5xl lg:col-span-6">Every day, buy more for less</h2>
            <p className="text-[15px] leading-relaxed text-body lg:col-span-5 lg:col-start-8">
              Mix any fragrances in the same size. The saving is applied automatically in your order.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 border-l border-t border-ink/10 lg:grid-cols-4">
            {MULTI_BUY.map((m) => {
              const was = priceFor(m.ml) * m.quantity
              return (
                <div key={m.ml} className="border-b border-r border-ink/10 bg-ivory p-5 sm:p-7">
                  <p className="font-serif text-3xl">
                    {m.quantity} × {m.ml}ml
                  </p>
                  <p className="mt-4 text-2xl font-medium tabular-nums">{fcfa(m.price)}</p>
                  <p className="mt-1 text-sm text-muted">
                    <span className="line-through">{fcfa(was)}</span>
                    <span className="ml-2 text-gold-deep">save {fcfa(was - m.price)}</span>
                  </p>
                </div>
              )
            })}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link to="/shop" className={buttonClass('ink', 'lg')}>
              Start your order
            </Link>
            <p className="text-sm text-body">
              Buying to resell?{' '}
              <Link to="/wholesale" className="font-medium text-ink underline underline-offset-4 hover:text-gold-deep">
                See wholesale &amp; starter kits
              </Link>
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

function WebsiteOfferSection({ campaign }: { campaign: NonNullable<ReturnType<typeof featuredVisitorDiscount>> }) {
  const { code } = useOffer()
  const [copied, setCopied] = useState(false)
  const applied = code === campaign.code

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(campaign.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — the code remains visible to copy manually */
    }
  }

  return (
    <section id="website-offer" className="scroll-mt-24 border-y border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-20">
        <Reveal className="lg:col-span-5">
          <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">
            <Tag className="size-3.5" aria-hidden />
            {campaign.kicker}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">{campaign.title}</h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-body">{campaign.description}</p>
          <p className="mt-4 text-sm text-muted">
            Valid {formatDate(campaign.startDate)} – {formatDate(campaign.endDate)}.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
          <div className="border border-ink/10 bg-ivory p-6 sm:p-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Your code</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="font-serif text-4xl tracking-[0.08em]">{campaign.code}</span>
              <span className="bg-gold px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
                Save {campaign.percent}%
              </span>
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-muted underline underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                {copied ? 'Copied' : 'Copy code'}
              </button>
            </div>

            {applied ? (
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <p role="status" className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  <Check className="size-4 text-whatsapp" aria-hidden /> Offer applied to your order summary.
                </p>
                <Link to="/shop" className={buttonClass('outline-dark', 'sm')}>
                  Shop fragrances
                </Link>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={() => offer.claim(campaign.code)} className={buttonClass('ink', 'md')}>
                  Apply offer
                </button>
                <Link to="/shop" className={buttonClass('outline-dark', 'md')}>
                  Start shopping
                </Link>
              </div>
            )}

            <ul className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-sm leading-relaxed text-body">
              {campaign.terms.map((term) => (
                <li key={term} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-gold-deep" aria-hidden />
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function OfferCard({ promo }: { promo: Promotion }) {
  const active = promoStatus(promo) === 'active'
  return (
    <article className="flex h-full flex-col border border-ink/10 bg-ivory">
      <div className="relative aspect-[16/9] overflow-hidden bg-sand">
        <img src={promo.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
        <span
          className={`absolute left-4 top-4 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] ${
            active ? 'bg-gold text-ink' : 'bg-ivory text-ink'
          }`}
        >
          {active ? left(promo) : `Starts ${formatDate(promo.startDate)}`}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">{promo.kicker}</p>
        <h3 className="mt-2 font-serif text-3xl leading-tight">{promo.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-body">{promo.description}</p>
        <div className="mt-5 space-y-3 border-t border-ink/10 pt-5">
          {promo.deals.map((d) => (
            <div key={d.title} className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-[15px]">{d.title}</p>
                <p className="text-xs text-muted">{d.valueNote}</p>
              </div>
              <p className="shrink-0 text-lg font-medium tabular-nums">
                {d.originalPrice && (
                  <span className="mr-2 text-sm text-muted line-through">{fcfa(d.originalPrice)}</span>
                )}
                {d.price > 0 ? fcfa(d.price) : 'Free'}
              </p>
            </div>
          ))}
        </div>
        <details className="group mt-5 text-sm text-body">
          <summary className="cursor-pointer list-none text-xs uppercase tracking-[0.16em] text-muted hover:text-ink">
            Terms &amp; conditions
          </summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {promo.terms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
        <div className="mt-auto pt-6">
          {active ? (
            <WhatsAppLink href={claim(promo)} className="w-full sm:w-auto">
              Claim on WhatsApp
            </WhatsAppLink>
          ) : (
            <p className="text-sm text-muted">Runs {formatRange(promo.startDate, promo.endDate)}.</p>
          )}
        </div>
      </div>
    </article>
  )
}
