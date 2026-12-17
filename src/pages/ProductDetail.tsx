import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ChevronLeft, MessageCircle, Truck } from 'lucide-react'

import { PageShell } from '../components/PageShell'
import { ProductThumb } from '../components/ProductThumb'
import { SizeSelector } from '../components/SizeSelector'
import { QtyStepper } from '../components/QtyStepper'
import { ProductCard } from '../components/ProductCard'
import { buttonClass } from '../lib/buttonStyles'
import { MULTI_BUY, audienceLabel, describe, getProduct, relatedTo, type Product, type SizeMl } from '../data/catalog'
import { siteConfig } from '../data/config'
import { fcfa, formatDate, priceFor, upcomingPrice } from '../lib/pricing'
import { cart } from '../lib/cart'
import { whatsappLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'
import NotFound from './NotFound'

const defaultSizeFor = (product: Product): SizeMl => (product.sizes.includes(10) ? 10 : product.sizes[0]) as SizeMl

export default function ProductDetail() {
  const { productId } = useParams()
  const product = getProduct(productId)
  if (!product) {
    return (
      <NotFound
        title="Fragrance not found"
        message="That fragrance may have been renamed or is no longer listed. Browse the full collection to find your scent."
      />
    )
  }
  // Keying by product id resets size/quantity state when navigating between fragrances.
  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }: { product: Product }) {
  usePageMeta(
    `${product.name} — ${audienceLabel(product.audience)} Perfume Oil`,
    `${product.name}: 100% undiluted perfume oil by S & N Fragrance World, in sizes from 6ml to 50ml. ${describe(product)} Order on WhatsApp with delivery across Cameroon.`,
  )

  const firstSize = defaultSizeFor(product)
  const [ml, setMl] = useState<SizeMl>(firstSize)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const unit = priceFor(ml)
  const deal = MULTI_BUY.find((m) => m.ml === ml)
  const change = upcomingPrice(ml)
  const hasNotes = product.notes.top.length + product.notes.middle.length + product.notes.base.length > 0
  const related = relatedTo(product)

  const add = () => {
    cart.add(product.id, ml, qty)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  const direct = whatsappLink(
    `Hello ${siteConfig.name}!\n\nI would like to order:\nProduct: ${product.name}\nSize: ${ml}ml\nQuantity: ${qty}\nPrice: ${fcfa(unit)} each\n\nPlease confirm availability and delivery arrangements.\n\nThank you!`,
  )

  return (
    <PageShell hideOrderBar reserveBottom>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1320px] px-5 pt-6 sm:px-6 lg:px-10">
        <Link
          to={`/shop?audience=${product.audience}`}
          className="-ml-1 inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.14em] text-muted hover:text-ink"
        >
          <ChevronLeft className="size-4" aria-hidden />
          {audienceLabel(product.audience)}
        </Link>
      </nav>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-24 pt-6 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:pb-28">
        {/* Image */}
        <div className="lg:col-span-6">
          <div className="sticky top-28 grid aspect-square place-items-center overflow-hidden bg-cream sm:aspect-[5/4] lg:aspect-[4/5]">
            <ProductThumb product={product} eager imgClassName="size-full object-cover" artClassName="h-[62%]" />
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-6 lg:pt-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-deep">
            {audienceLabel(product.audience)} · Perfume oil
          </p>
          <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl">{product.name}</h1>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-body">{describe(product)}</p>
          {product.family && (
            <p className="mt-3 text-sm text-muted">
              Fragrance family: <span className="text-ink">{product.family}</span>
            </p>
          )}

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-body">
            {siteConfig.productFacts.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="mt-0.5 size-3.5 shrink-0 text-gold-deep" aria-hidden />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.2em]">Choose your size</h2>
              <Link to="/sizes-prices" className="text-xs text-muted underline underline-offset-4 hover:text-ink">
                Size guide
              </Link>
            </div>
            <SizeSelector value={ml} onChange={setMl} available={product.sizes} />
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-ink/10 pt-6">
            <div>
              <p className="font-serif text-4xl tabular-nums">{fcfa(unit * qty)}</p>
              <p className="mt-1 text-sm text-muted">
                {ml}ml · {fcfa(unit)} each
              </p>
            </div>
            <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label="Quantity" />
          </div>

          {(deal || change) && (
            <div className="mt-4 space-y-1 text-sm text-gold-deep">
              {deal && (
                <p>
                  Multi-buy: any {deal.quantity} × {ml}ml for {fcfa(deal.price)} — applied in your order.
                </p>
              )}
              {change && (
                <p>
                  {ml}ml price becomes {fcfa(change.price)} from {formatDate(change.from)}.
                </p>
              )}
            </div>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={add} className={`${buttonClass(added ? 'gold' : 'ink', 'lg')} w-full`}>
              {added ? (
                <>
                  <Check className="size-4" aria-hidden /> Added to order
                </>
              ) : (
                'Add to order'
              )}
            </button>
            <a
              href={direct}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass('whatsapp', 'lg')} w-full`}
            >
              <MessageCircle className="size-4" aria-hidden /> Order on WhatsApp
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">
            We confirm availability on WhatsApp before you pay. Sending a message does not confirm an order.
          </p>

          {/* Notes */}
          <div className="mt-12 border-t border-ink/10 pt-8">
            <h2 className="font-serif text-2xl">Fragrance notes</h2>
            {hasNotes ? (
              <dl className="mt-5 grid gap-5 sm:grid-cols-3">
                {(['top', 'middle', 'base'] as const).map((k) => (
                  <div key={k}>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">{k} notes</dt>
                    <dd className="mt-2 text-[15px] text-body">{product.notes[k].join(', ') || '—'}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-[15px] leading-relaxed text-body">
                Notes for this fragrance are being added. Ask us on WhatsApp and we'll describe how it wears.
              </p>
            )}
          </div>

          <div className="mt-8 flex gap-4 border-t border-ink/10 pt-8">
            <Truck className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden />
            <div className="text-[15px] leading-relaxed text-body">
              <p className="text-ink">Delivery across Cameroon, on {siteConfig.delivery.days.toLowerCase()}</p>
              <p className="mt-1">
                {siteConfig.delivery.zones.map((z) => `${z.label}: ${fcfa(z.fee)}`).join(' · ')}. Or collect from our
                pickup point at {siteConfig.pickup.location}, {siteConfig.pickup.days}.{' '}
                <Link to="/contact#delivery" className="underline underline-offset-4 hover:text-ink">
                  Delivery details
                </Link>
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted">{siteConfig.productCautions.join(' · ')}</p>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-ink/10 bg-cream">
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
            <h2 className="font-serif text-4xl font-medium">You may also like</h2>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile sticky add */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ink/10 bg-ivory px-4 py-3 md:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted">
            {product.name} · {ml}ml × {qty}
          </p>
          <p className="font-medium tabular-nums">{fcfa(unit * qty)}</p>
        </div>
        <button type="button" onClick={add} className={buttonClass(added ? 'gold' : 'ink', 'md')}>
          {added ? 'Added' : 'Add to order'}
        </button>
      </div>
    </PageShell>
  )
}
