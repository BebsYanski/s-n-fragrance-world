import { Link } from 'react-router-dom'
import { Check, Package, Truck, Wallet } from 'lucide-react'

import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { WhatsAppLink } from '../components/Buttons'
import { buttonClass } from '../lib/buttonStyles'
import { siteConfig } from '../data/config'
import { IMAGES } from '../data/images'
import {
  RESELLER_UNIT_PRICES,
  STARTER_KITS,
  WHOLESALE_DELIVERY_NOTE,
  WHOLESALE_PAYMENT,
  WHOLESALE_PRICE_LIST,
  WHOLESALE_WITHOUT_BOTTLES,
  starterKitProjectedMargin,
  starterKitResaleValue,
  type StarterKit,
} from '../data/wholesale'
import { fcfa } from '../lib/pricing'
import { quickMessage } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'

const kitMessage = (kit: StarterKit) => quickMessage(`I would like to order the ${kit.name} (${fcfa(kit.price)}).`)

export default function Wholesale() {
  usePageMeta(
    'Wholesale & Starter Kits',
    'Wholesale perfume oil and reseller starter kits from S & N Fragrance World: wholesale price list from 12 bottles, Bronze, Silver and Gold starter kits, suggested resale prices and nationwide delivery from Buea.',
  )

  return (
    <PageShell>
      {/* Hero */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
              Wholesale &amp; reseller starter kits
            </p>
            <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
              Wholesale perfume oils
              <span className="block italic text-gold-soft">for your business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ivory/80">
              Stock S &amp; N 100% undiluted perfume oils in your shop, salon or online store. Order wholesale perfume
              oil with bottles from as few as 12 pieces, or start with a complete Bronze, Silver or Gold starter kit —
              delivered nationwide from Buea.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink href={quickMessage("I'm interested in wholesale perfume oil or a starter kit.")} size="lg">
                Order wholesale
              </WhatsAppLink>
              <Link to="/wholesale#kits" className={buttonClass('outline-light', 'lg')}>
                Compare starter kits
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-1 gap-5 border-t border-ivory/15 pt-6 sm:grid-cols-3">
              <Fact label="Wholesale from" value="12 bottles" />
              <Fact label="Starter kits from" value={fcfa(50000)} />
              <Fact label="Delivery" value="Nationwide" />
            </dl>
          </div>
          <Reveal className="lg:col-span-5" delay={0.05}>
            <img
              src={IMAGES.wholesale.starterKit}
              alt="S & N Fragrance World Oil Perfume Starter Kit flyer showing the Bronze, Silver and Gold packages, prices and Mobile Money details"
              className="mx-auto w-full max-w-[430px] border border-gold/25 object-contain"
              fetchPriority="high"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* Wholesale price list */}
      <section id="price-list" className="scroll-mt-24 bg-ivory">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
          <Reveal className="min-w-0 lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Wholesale price list</p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Perfume oil, <span className="italic text-gold-deep">by the pack.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-body">
              Minimum order with bottles. Every bottle is filled with 100% undiluted perfume oil, bottled in Cameroon.
            </p>

            <ul className="mt-10 border-t border-ink/15">
              {WHOLESALE_PRICE_LIST.map((row) => (
                <li
                  key={row.ml}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/10 py-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-3xl">{row.ml}ml</span>
                    <span className="text-sm text-muted">{row.bottles} bottles minimum</span>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-3xl tabular-nums">{fcfa(row.price)}</p>
                    <p className="text-xs text-muted tabular-nums">
                      {fcfa(Math.round(row.price / row.bottles))} per bottle
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-l-2 border-gold pl-5">
              <h3 className="font-serif text-2xl">Without bottles</h3>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-body">{WHOLESALE_WITHOUT_BOTTLES}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink href={quickMessage('I would like to order wholesale perfume oil with bottles.')} size="md">
                Order wholesale on WhatsApp
              </WhatsAppLink>
              <WhatsAppLink
                href={quickMessage(
                  'I would like to ask about perfume oil without bottles (100ml and 50ml nozzle bottles).',
                )}
                variant="outline-dark"
                size="md"
              >
                Ask about oil without bottles
              </WhatsAppLink>
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-5" delay={0.05}>
            <img
              src={IMAGES.wholesale.priceList}
              alt="S & N Fragrance World Wholesaler Price list Perfume Oil flyer with minimum order prices for 3ml, 6ml, 10ml and 15ml bottles, nozzle bottle options and contact numbers"
              loading="lazy"
              decoding="async"
              className="w-full border border-ink/10 object-contain"
            />
          </Reveal>
        </div>
      </section>

      {/* Starter kits */}
      <section id="kits" className="scroll-mt-24 border-y border-ink/10 bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">
                Oil Perfume Starter Kit
              </p>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">
                Start selling with a <span className="italic text-gold-deep">complete kit.</span>
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-body lg:col-span-5">
              Each kit comes with a mix of bottle sizes so you can offer options from day one. Pay by Mobile Money, then
              confirm delivery details on WhatsApp.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {STARTER_KITS.map((kit, i) => (
              <Reveal key={kit.id} delay={i * 0.05} className="h-full min-w-0">
                <article
                  className={`flex h-full min-w-0 flex-col border bg-ivory p-6 sm:p-8 ${
                    kit.id === 'gold' ? 'border-gold-deep/45' : 'border-ink/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">{kit.tier}</p>
                      <h3 className="mt-1 font-serif text-3xl leading-tight">{kit.name}</h3>
                    </div>
                    <Package className="mt-1 size-5 shrink-0 text-gold-deep" aria-hidden />
                  </div>
                  <p className="mt-5 font-serif text-5xl tabular-nums">{fcfa(kit.price)}</p>

                  <ul className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-[15px]">
                    {kit.includes.map((item) => (
                      <li key={item.ml} className="flex items-start gap-2.5">
                        <Check className="mt-1 size-4 shrink-0 text-gold-deep" aria-hidden />
                        <span>
                          {item.quantity} × {item.ml}ml bottles
                        </span>
                      </li>
                    ))}
                    {kit.extras.map((extra) => (
                      <li key={extra} className="flex items-start gap-2.5">
                        <Check className="mt-1 size-4 shrink-0 text-gold-deep" aria-hidden />
                        <span>{extra}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 space-y-1.5 border-t border-ink/10 pt-4 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">Suggested resale value</dt>
                      <dd className="font-medium tabular-nums">{fcfa(starterKitResaleValue(kit))}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">Projected margin</dt>
                      <dd className="font-medium tabular-nums text-gold-deep">
                        {fcfa(starterKitProjectedMargin(kit))}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-auto pt-6">
                    <WhatsAppLink href={kitMessage(kit)} className="w-full">
                      Order {kit.name.replace(' Package', '')} kit
                    </WhatsAppLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">
            Suggested resale values use the suggested prices in the Starter Kit plan and the bottle counts in each
            package, before delivery and other costs. Confirm current pack contents, prices and availability on
            WhatsApp.
          </p>
        </div>
      </section>

      {/* Suggested resale prices */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">The reseller plan</p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Buying price, <span className="italic text-gold-deep">suggested resale.</span>
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-body">
              The Starter Kit plan gives a suggested resale price for each bottle size. You set your own prices — these
              are a guide.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Suggested resale prices apply to bottles from starter kits and can differ from the retail prices on the
              shop.
            </p>
            <WhatsAppLink
              href={quickMessage('I have a question about the Starter Kit plan and resale prices.')}
              variant="outline-dark"
              className="mt-8"
            >
              Ask about the plan
            </WhatsAppLink>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-7" delay={0.05}>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <caption className="sr-only">
                  Starter Kit buying prices, suggested selling prices and margin per bottle
                </caption>
                <thead>
                  <tr className="border-b border-ink/15 text-[11px] uppercase tracking-[0.18em] text-muted">
                    <th scope="col" className="py-3 pr-3 font-medium">
                      Size
                    </th>
                    <th scope="col" className="py-3 pr-3 font-medium">
                      Buying price
                    </th>
                    <th scope="col" className="py-3 pr-3 font-medium">
                      Suggested selling
                    </th>
                    <th scope="col" className="py-3 font-medium">
                      Margin / bottle
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RESELLER_UNIT_PRICES.map((row) => (
                    <tr key={row.ml} className="border-b border-ink/10">
                      <td className="whitespace-nowrap py-4 pr-3 font-serif text-2xl">{row.ml}ml</td>
                      <td className="whitespace-nowrap py-4 pr-3 tabular-nums text-body">{fcfa(row.buying)}</td>
                      <td className="whitespace-nowrap py-4 pr-3 tabular-nums">{fcfa(row.selling)}</td>
                      <td className="whitespace-nowrap py-4 tabular-nums text-gold-deep">
                        {fcfa(row.selling - row.buying)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Buying prices and suggested selling prices are transcribed from the handwritten Starter Kit plan. Margin
              per bottle is the difference between the two.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Payment and delivery */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">
          <Reveal className="min-w-0">
            <Wallet className="size-5 text-gold" aria-hidden />
            <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-gold">Starter kit payment</p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight">Mobile Money</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/75">{WHOLESALE_PAYMENT.note}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {WHOLESALE_PAYMENT.methods.map((method) => (
                <div key={method.id} className="border-t-2 border-gold/60 pt-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">{method.label}</p>
                  <p className="mt-3 font-serif text-3xl tabular-nums">{method.number}</p>
                  <p className="mt-1 text-sm text-ivory/70">{method.name}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-ivory/55">
              Retail orders use the payment details on the{' '}
              <Link to="/contact#payment" className="underline underline-offset-4 hover:text-gold-soft">
                Contact page
              </Link>
              .
            </p>
          </Reveal>

          <Reveal className="min-w-0" delay={0.05}>
            <Truck className="size-5 text-gold" aria-hidden />
            <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-gold">Delivery &amp; contact</p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight">Nationwide, from Buea.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/75">{WHOLESALE_DELIVERY_NOTE}</p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/75">
              Call or WhatsApp{' '}
              {siteConfig.contact.phones.map((phone, i) => (
                <span key={phone}>
                  {i > 0 ? ' · ' : ''}
                  <a href={`tel:+237${phone.replace(/\s/g, '')}`} className="hover:text-gold-soft">
                    {phone}
                  </a>
                </span>
              ))}
              .
            </p>
            <WhatsAppLink
              href={quickMessage('I have a question about wholesale or starter kits.')}
              size="lg"
              className="mt-8"
            >
              Talk to us on WhatsApp
            </WhatsAppLink>
          </Reveal>
        </div>
      </section>
    </PageShell>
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
