import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { cart, useCart } from '../lib/cart'
import { getProduct } from '../data/catalog'
import { cartTotals, fcfa, priceFor } from '../lib/pricing'
import { applyVisitorDiscount } from '../lib/discounts'
import { useOffer } from '../lib/offerStore'
import { ProductThumb } from './ProductThumb'
import { QtyStepper } from './QtyStepper'
import { Button } from './Buttons'

/** The order drawer. Opens when something is added; leads to the order review page. */
export function CartDrawer() {
  const { lines, open } = useCart()
  const { code } = useOffer()
  const navigate = useNavigate()
  const t = cartTotals(lines)
  const discount = applyVisitorDiscount(t.subtotal, code)
  const subtotal = discount ? discount.subtotalAfter : t.subtotal

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cart.close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const goToReview = () => {
    cart.close()
    navigate('/order')
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your order">
          <motion.div
            className="absolute inset-0 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => cart.close()}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-5 sm:px-6">
              <div>
                <h2 className="font-serif text-2xl">Your order</h2>
                <p className="text-xs text-muted">
                  {t.count} bottle{t.count === 1 ? '' : 's'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close order summary"
                onClick={() => cart.close()}
                className="-mr-2 grid size-10 place-items-center"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag className="size-8 text-taupe" aria-hidden />
                <p className="mt-4 font-serif text-2xl">Nothing here yet</p>
                <p className="mt-2 text-sm text-muted">Choose a fragrance and a size to start your order.</p>
                <Button
                  variant="ink"
                  className="mt-6"
                  onClick={() => {
                    cart.close()
                    navigate('/shop')
                  }}
                >
                  Browse fragrances
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5 sm:px-6">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => {
                      const p = getProduct(l.productId)
                      if (!p) return null
                      return (
                        <motion.li
                          key={`${l.productId}-${l.ml}`}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex gap-4 py-5">
                            <div className="grid h-20 w-16 shrink-0 place-items-center overflow-hidden bg-cream">
                              <ProductThumb product={p} imgClassName="size-full object-cover" artClassName="h-14" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    cart.close()
                                    navigate(`/fragrance/${p.id}`)
                                  }}
                                  className="text-left font-serif text-lg leading-tight hover:text-gold-deep"
                                >
                                  {p.name}
                                </button>
                                <p className="shrink-0 text-sm font-medium tabular-nums">
                                  {fcfa(priceFor(l.ml) * l.qty)}
                                </p>
                              </div>
                              <p className="mt-1 text-xs text-muted">
                                {l.ml}ml · {fcfa(priceFor(l.ml))} each
                              </p>
                              <div className="mt-3 flex items-center justify-between">
                                <QtyStepper
                                  size="sm"
                                  value={l.qty}
                                  onChange={(n) => cart.setQty(l.productId, l.ml, n)}
                                  label={`${p.name} ${l.ml}ml quantity`}
                                />
                                <button
                                  type="button"
                                  onClick={() => cart.remove(l.productId, l.ml)}
                                  className="text-xs text-muted underline underline-offset-4 hover:text-ink"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-ink/10 bg-cream px-5 py-5 sm:px-6">
                  {t.savings > 0 && (
                    <div className="mb-2 flex justify-between text-sm text-gold-deep">
                      <span>Multi-buy savings</span>
                      <span className="tabular-nums">−{fcfa(t.savings)}</span>
                    </div>
                  )}
                  {discount && (
                    <div className="mb-2 flex justify-between text-sm text-gold-deep">
                      <span>
                        Website offer ({discount.code}, {discount.percent}%)
                      </span>
                      <span className="tabular-nums">−{fcfa(discount.amount)}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm">Subtotal</span>
                    <span className="font-serif text-2xl tabular-nums">{fcfa(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Delivery is added on the next step.</p>
                  <Button variant="ink" size="lg" className="mt-4 w-full" onClick={goToReview}>
                    Review order
                  </Button>
                  <button
                    type="button"
                    onClick={() => cart.close()}
                    className="mt-3 w-full text-center text-xs uppercase tracking-[0.16em] text-muted hover:text-ink"
                  >
                    Keep browsing
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
