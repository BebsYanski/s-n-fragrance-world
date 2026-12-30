import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, ChevronLeft, MessageCircle, Star } from 'lucide-react'
import type { ReactNode } from 'react'

import { PageShell } from '../components/PageShell'
import { ProductThumb } from '../components/ProductThumb'
import { QtyStepper } from '../components/QtyStepper'
import { buttonClass } from '../lib/buttonStyles'
import { getProduct } from '../data/catalog'
import { siteConfig } from '../data/config'
import { VISITOR_DISCOUNTS } from '../data/discounts'
import { cart, useCart } from '../lib/cart'
import { cartTotals, fcfa } from '../lib/pricing'
import { applyVisitorDiscount } from '../lib/discounts'
import { offer, useOffer } from '../lib/offerStore'
import { buildOrderMessage, whatsappLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'

const inputCls =
  'h-12 w-full border border-ink/15 bg-ivory px-4 text-[15px] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-taupe focus:border-ink focus:bg-white focus:ring-1 focus:ring-gold/40'

export default function OrderReview() {
  usePageMeta(
    'Review Your Order',
    'Review your S & N Fragrance World order, choose delivery or pickup, and send your order to us on WhatsApp for confirmation.',
  )
  const navigate = useNavigate()
  const { lines } = useCart()
  const { code: offerCode } = useOffer()

  const [name, setName] = useState('')
  const [method, setMethod] = useState(siteConfig.delivery.zones[0].id)
  const [location, setLocation] = useState('')
  const [instructions, setInstructions] = useState('')
  const [offerInput, setOfferInput] = useState('')
  const [offerError, setOfferError] = useState('')
  const [offerNotice, setOfferNotice] = useState('')
  const [preview, setPreview] = useState(false)
  const [sent, setSent] = useState(false)
  const [touched, setTouched] = useState(false)

  const t = cartTotals(lines)
  const discount = applyVisitorDiscount(t.subtotal, offerCode)
  const discountAmount = discount?.amount ?? 0
  const zone = siteConfig.delivery.zones.find((z) => z.id === method)
  const fee = zone?.fee ?? 0
  const total = t.subtotal - discountAmount + fee
  const needsLocation = method !== 'pickup'
  const locationMissing = needsLocation && !location.trim()
  const message = useMemo(
    () => buildOrderMessage(lines, { name, location, method, instructions, discountCode: offerCode }),
    [lines, name, location, method, instructions, offerCode],
  )

  const applyOffer = () => {
    const result = offer.claim(offerInput)
    if (!result.ok) {
      setOfferNotice('')
      setOfferError(
        result.reason === 'invalid'
          ? "That code isn't recognised. Check the spelling and try again."
          : "That code isn't active right now.",
      )
      return
    }
    const applied = applyVisitorDiscount(t.subtotal, result.code)
    if (!applied) {
      offer.clear()
      setOfferNotice('')
      setOfferError("That code can't be applied to this order yet.")
      return
    }
    setOfferInput('')
    setOfferError('')
    setOfferNotice(`Offer ${result.code} applied — ${applied.percent}% off your perfume oils.`)
  }

  const removeOffer = () => {
    offer.clear()
    setOfferError('')
    setOfferNotice('')
  }

  const send = () => {
    setTouched(true)
    if (locationMissing || lines.length === 0) return
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  if (sent) {
    return (
      <SentState
        onBrowse={() => navigate('/shop')}
        onHome={() => {
          cart.clear()
          navigate('/')
        }}
      />
    )
  }

  return (
    <PageShell hideOrderBar reserveBottom={lines.length > 0}>
      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <Link
          to="/shop"
          className="-ml-1 inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.14em] text-muted hover:text-ink"
        >
          <ChevronLeft className="size-4" aria-hidden /> Continue shopping
        </Link>
        <h1 className="mt-4 font-serif text-5xl font-medium sm:text-6xl">Review your order</h1>
        <p className="mt-3 max-w-xl text-[15px] text-body">
          Check your fragrances, tell us where to deliver, and send your order to us on WhatsApp. We'll reply to confirm
          availability, delivery and payment.
        </p>

        {lines.length === 0 ? (
          <div className="mt-12 border border-ink/10 bg-cream px-6 py-16 text-center">
            <p className="font-serif text-3xl">Your order is empty</p>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-body">
              Browse the collection, pick your sizes and add a few fragrances to get started.
            </p>
            <Link to="/shop" className={`${buttonClass('ink')} mt-6`}>
              Browse fragrances
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
            {/* Left: items + details */}
            <div className="min-w-0 space-y-12">
              <section aria-labelledby="items">
                <h2 id="items" className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">
                  Your fragrances
                </h2>
                <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => {
                      const p = getProduct(l.productId)
                      if (!p) return null
                      return (
                        <motion.li
                          key={`${l.productId}-${l.ml}`}
                          layout
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex gap-4 py-5">
                            <Link
                              to={`/fragrance/${p.id}`}
                              className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden bg-cream"
                              aria-label={`View ${p.name}`}
                            >
                              <ProductThumb product={p} imgClassName="size-full object-cover" artClassName="h-16" />
                            </Link>
                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                              <div className="min-w-0">
                                <Link
                                  to={`/fragrance/${p.id}`}
                                  className="font-serif text-xl leading-tight hover:text-gold-deep"
                                >
                                  {p.name}
                                </Link>
                                <p className="mt-1 text-sm text-muted">{l.ml}ml</p>
                                <button
                                  type="button"
                                  onClick={() => cart.remove(l.productId, l.ml)}
                                  className="mt-1 text-xs text-muted underline underline-offset-4 hover:text-ink"
                                >
                                  Remove
                                </button>
                              </div>
                              <div className="flex items-center justify-between gap-6 sm:justify-end">
                                <QtyStepper
                                  size="sm"
                                  value={l.qty}
                                  onChange={(n) => cart.setQty(l.productId, l.ml, n)}
                                  label={`${p.name} ${l.ml}ml quantity`}
                                />
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>
              </section>

              {VISITOR_DISCOUNTS.length > 0 && (
                <section aria-labelledby="offer-code" className="border border-ink/10 bg-cream p-5 sm:p-6">
                  <h2 id="offer-code" className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">
                    Website offer
                  </h2>
                  {discount ? (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="flex items-center gap-2 text-sm text-ink">
                        <Check className="size-4 shrink-0 text-whatsapp" aria-hidden />
                        <span>
                          <span className="font-medium tracking-[0.06em]">{discount.code}</span> — {discount.title} (
                          {discount.percent}% off your perfume oils)
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={removeOffer}
                        className="text-xs uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="mt-2 text-sm leading-relaxed text-body">
                        Have a code from our website or WhatsApp? Apply it to your retail order.
                      </p>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <label htmlFor="offer-code-input" className="sr-only">
                          Website offer code
                        </label>
                        <input
                          id="offer-code-input"
                          value={offerInput}
                          onChange={(e) => {
                            setOfferInput(e.target.value)
                            setOfferError('')
                          }}
                          className={`${inputCls} sm:max-w-xs`}
                          placeholder="Enter offer code"
                          autoCapitalize="characters"
                          autoComplete="off"
                          spellCheck={false}
                          aria-invalid={Boolean(offerError)}
                          aria-describedby={offerError ? 'offer-error' : undefined}
                        />
                        <button type="button" onClick={applyOffer} className={buttonClass('ink', 'md')}>
                          Apply code
                        </button>
                      </div>
                    </>
                  )}
                  {offerNotice && (
                    <p role="status" className="mt-2 text-xs text-gold-deep">
                      {offerNotice}
                    </p>
                  )}
                  {offerError && (
                    <p id="offer-error" role="alert" className="mt-2 text-xs text-danger">
                      {offerError}
                    </p>
                  )}
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    <Link to="/offers" className="underline underline-offset-4 hover:text-ink">
                      Offer terms apply
                    </Link>{' '}
                    — retail perfume oils only; delivery is not discounted.
                  </p>
                </section>
              )}

              <section aria-labelledby="details" className="space-y-6">
                <h2 id="details" className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">
                  Delivery details
                </h2>

                <Field label="Your name" hint="Optional">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className={inputCls}
                    placeholder="e.g. Ngozi"
                  />
                </Field>

                <fieldset>
                  <legend className="mb-2 text-sm font-medium">How would you like to receive it?</legend>
                  <div className="grid gap-2">
                    {[
                      ...siteConfig.delivery.zones.map((z) => ({
                        id: z.id,
                        label: z.label,
                        sub: z.note,
                        fee: z.fee,
                      })),
                      {
                        id: 'pickup',
                        label: `Pick up at ${siteConfig.pickup.location}`,
                        sub: `Pickup point only — ${siteConfig.pickup.days}, ${siteConfig.pickup.hours}`,
                        fee: 0,
                      },
                    ].map((o) => (
                      <label
                        key={o.id}
                        className={`flex cursor-pointer items-start gap-3 border px-4 py-3.5 transition-colors duration-150 ${
                          method === o.id ? 'border-ink bg-cream' : 'border-ink/15 hover:border-ink/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="method"
                          checked={method === o.id}
                          onChange={() => setMethod(o.id)}
                          className="mt-1 accent-[#16130f]"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px]">{o.label}</span>
                          <span className="block text-xs text-muted">{o.sub}</span>
                        </span>
                        <span className="shrink-0 text-sm tabular-nums">{o.fee ? fcfa(o.fee) : 'Free'}</span>
                      </label>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    Deliveries go out on {siteConfig.delivery.days.toLowerCase()}. We are an online boutique — pickup is
                    a courtesy point, not a shop.
                  </p>
                </fieldset>

                {needsLocation && (
                  <Field
                    label="Delivery location"
                    hint="Town and neighbourhood"
                    error={touched && locationMissing ? 'Please tell us where to deliver.' : undefined}
                  >
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className={inputCls}
                      placeholder={method === 'buea' ? 'e.g. Molyko, near the junction' : 'e.g. Douala, Bonamoussadi'}
                      aria-invalid={touched && locationMissing}
                    />
                  </Field>
                )}

                <Field label="Anything else?" hint="Optional">
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    rows={3}
                    className={`${inputCls} h-auto py-3`}
                    placeholder="Gift note, preferred transport agency, best time to call…"
                  />
                </Field>
              </section>
            </div>

            {/* Right: summary */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="bg-ink p-6 text-ivory sm:p-8">
                <h2 className="font-serif text-2xl">Summary</h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <Row label={`${t.count} bottle${t.count === 1 ? '' : 's'}`} value={fcfa(t.listTotal)} />
                  {t.savings > 0 && (
                    <div>
                      <Row label="Multi-buy savings" value={`−${fcfa(t.savings)}`} gold />
                      <ul className="mt-1 space-y-0.5 text-xs text-ivory/55">
                        {t.applied.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {discount && (
                    <Row
                      label={`Website offer (${discount.code}, ${discount.percent}%)`}
                      value={`−${fcfa(discount.amount)}`}
                      gold
                    />
                  )}
                  <Row
                    label={method === 'pickup' ? 'Pickup' : 'Delivery'}
                    value={method === 'pickup' ? 'Free' : fcfa(fee)}
                  />
                </dl>
                <div className="mt-6 flex items-baseline justify-between border-t border-ivory/15 pt-5">
                  <span className="text-sm">Estimated total</span>
                  <span className="font-serif text-3xl tabular-nums text-gold-soft">{fcfa(total)}</span>
                </div>

                <button type="button" onClick={send} className={`${buttonClass('whatsapp', 'lg')} mt-6 w-full`}>
                  <MessageCircle className="size-4" aria-hidden /> Send order on WhatsApp
                </button>
                <p className="mt-3 text-xs leading-relaxed text-ivory/60">
                  This opens WhatsApp with your order written out. Your order is confirmed only when S &amp; N replies.
                </p>

                <button
                  type="button"
                  onClick={() => setPreview((v) => !v)}
                  className="mt-6 flex w-full items-center justify-between border-t border-ivory/15 pt-4 text-[12px] uppercase tracking-[0.14em] text-ivory/75"
                  aria-expanded={preview}
                >
                  Preview message
                  <ChevronDown
                    className={`size-4 transition-transform duration-200 ${preview ? 'rotate-180' : ''}`}
                    aria-hidden
                  />
                </button>
                <AnimatePresence initial={false}>
                  {preview && (
                    <motion.pre
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap bg-ink-3 p-4 font-sans text-xs leading-relaxed text-ivory/85"
                    >
                      {message}
                    </motion.pre>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-4 border border-ink/10 p-5 text-sm text-body">
                <p className="font-medium text-ink">Paying</p>
                <p className="mt-1 leading-relaxed">
                  Once we confirm, pay by MTN Mobile Money or Orange Money and forward a screenshot on WhatsApp.{' '}
                  <Link to="/contact#payment" className="underline underline-offset-4 hover:text-ink">
                    Payment details
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Mobile sticky send */}
      {lines.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ivory/10 bg-ink px-4 py-3 text-ivory lg:hidden">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Estimated total</p>
            <p className="font-medium tabular-nums">{fcfa(total)}</p>
          </div>
          <button type="button" onClick={send} className={buttonClass('whatsapp', 'md')}>
            <MessageCircle className="size-4" aria-hidden /> Send on WhatsApp
          </button>
        </div>
      )}
    </PageShell>
  )
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="mt-1.5 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  )
}

function Row({ label, value, gold }: { label: string; value: string; gold?: boolean }) {
  return (
    <div className={`flex justify-between ${gold ? 'text-gold-soft' : 'text-ivory/80'}`}>
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  )
}

function SentState({ onBrowse, onHome }: { onBrowse: () => void; onHome: () => void }) {
  return (
    <PageShell hideOrderBar>
      <section className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-6 lg:py-32">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-deep">Order sent to WhatsApp</p>
        <h1 className="mt-4 font-serif text-5xl font-medium leading-tight sm:text-6xl">
          Thank you — we'll be in touch.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-body">
          Your order message is ready in WhatsApp. Once you send it, S &amp; N will reply to confirm availability,
          delivery and payment. Your order is not confirmed until we reply.
        </p>
        <div className="mx-auto mt-10 max-w-md border-t border-ink/10 pt-6 text-left text-sm text-body">
          <p className="font-medium text-ink">WhatsApp didn't open?</p>
          <p className="mt-1">
            Message us on {siteConfig.contact.whatsappDisplay} or call {siteConfig.contact.phones.join(' / ')}.
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={siteConfig.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-gold-deep underline underline-offset-4"
          >
            <Star className="size-3.5 fill-current" aria-hidden />
            Leave a Google review
          </a>
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onBrowse} className={buttonClass('ink', 'lg')}>
            Keep browsing
          </button>
          <button type="button" onClick={onHome} className={buttonClass('outline-dark', 'lg')}>
            Clear order &amp; go home
          </button>
        </div>
      </section>
    </PageShell>
  )
}
