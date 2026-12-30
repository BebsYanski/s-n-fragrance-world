import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { ScrollProgress } from './ScrollProgress'
import { CartDrawer } from './CartDrawer'
import { VisitorOfferBar } from './VisitorOfferBar'
import { WhatsAppFab } from './WhatsAppFab'
import { cart, useCart } from '../lib/cart'
import { applyVisitorDiscount } from '../lib/discounts'
import { useOffer } from '../lib/offerStore'
import { cartTotals, fcfa } from '../lib/pricing'

/** Header, footer, order drawer and the mobile order bar around every page. */
export function PageShell({
  children,
  hideOrderBar = false,
  reserveBottom = false,
}: {
  children: ReactNode
  hideOrderBar?: boolean
  /** The page draws its own fixed mobile bar; leave room for it. */
  reserveBottom?: boolean
}) {
  const { lines, open } = useCart()
  const { code } = useOffer()
  const t = cartTotals(lines)
  const discount = applyVisitorDiscount(t.subtotal, code)
  const barSubtotal = discount ? discount.subtotalAfter : t.subtotal
  const showBar = !hideOrderBar && !open && t.count > 0

  return (
    <div className={`min-h-screen bg-ivory font-sans text-ink ${showBar || reserveBottom ? 'pb-[72px] md:pb-0' : ''}`}>
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only z-[60] bg-gold px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <VisitorOfferBar />
      <main id="main">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <WhatsAppFab raised={showBar || reserveBottom} hidden={open} />

      {/* Mobile: the order is always one tap away */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-30 border-t border-ivory/10 bg-ink px-4 py-3 md:hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          >
            <button
              type="button"
              onClick={() => cart.open()}
              className="flex w-full items-center justify-between text-ivory"
            >
              <span className="text-left">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-gold">Your order</span>
                <span className="text-sm">
                  {t.count} bottle{t.count === 1 ? '' : 's'} · {fcfa(barSubtotal)}
                </span>
              </span>
              <span className="bg-gold px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
                View order
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
