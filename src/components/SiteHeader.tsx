import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react'
import { Logo } from './Logo'
import { WhatsAppLink } from './Buttons'
import { buttonClass } from '../lib/buttonStyles'
import { MORE_NAV_ITEMS, NAV_ITEMS, PRIMARY_NAV_ITEMS } from '../lib/navigation'
import { cart, useCart } from '../lib/cart'
import { quickMessage } from '../lib/whatsapp'
import { siteConfig } from '../data/config'
import { featuredPromotion } from '../lib/pricing'

export function SiteHeader() {
  const { lines, lastAdded } = useCart()
  const [menu, setMenu] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const promo = featuredPromotion()
  const reduceMotion = useReducedMotion()
  const onFragrance = location.pathname.startsWith('/fragrance/')

  // Lock page scroll and allow Escape to close the mobile menu. Links inside
  // the overlay close it via onClick, so no route-change effect is needed here.
  useEffect(() => {
    if (!menu) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  // Close the desktop “More” disclosure on outside clicks, Escape and browser
  // back/forward navigation (links inside the panel close it on click).
  useEffect(() => {
    const close = () => setMoreOpen(false)
    window.addEventListener('popstate', close)
    return () => window.removeEventListener('popstate', close)
  }, [])

  useEffect(() => {
    if (!moreOpen) return
    const onPointerDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  const isActive = (to: string, end?: boolean) => {
    if (end) return location.pathname === to
    if (to === '/shop') return location.pathname === '/shop' || onFragrance
    return location.pathname === to || location.pathname.startsWith(`${to}/`)
  }
  const moreActive = MORE_NAV_ITEMS.some((n) => isActive(n.to, n.end))

  return (
    <>
      {promo && (
        <Link
          to="/offers"
          className="promo-bar block w-full bg-gold px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-150 hover:bg-gold-soft"
        >
          {promo.kicker} · <span className="underline underline-offset-4">{promo.title}</span>
        </Link>
      )}
      <header className="sticky top-0 z-40 border-b border-ivory/10 bg-ink/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 lg:px-10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="-ml-2 grid size-10 place-items-center text-ivory xl:hidden"
              aria-label="Open menu"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            >
              <Menu className="size-5" aria-hidden />
            </button>

            <Link to="/" className="shrink-0" aria-label="S & N Fragrance World — home">
              <Logo tone="light" size="sm" />
            </Link>
          </div>

          <nav className="hidden items-center gap-6 xl:flex 2xl:gap-8" aria-label="Main">
            {PRIMARY_NAV_ITEMS.map((n) => {
              const active = isActive(n.to, n.end)
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-2 text-[12px] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-150 ${
                    active ? 'text-gold' : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden
                  />
                </Link>
              )
            })}

            <div ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-controls="desktop-more-menu"
                onClick={() => setMoreOpen((open) => !open)}
                className={`group relative inline-flex items-center gap-1 py-2 text-[12px] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-150 ${
                  moreActive || moreOpen ? 'text-gold' : 'text-ivory/75 hover:text-ivory'
                }`}
              >
                More
                <ChevronDown
                  className={`size-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  strokeWidth={1.75}
                  aria-hidden
                />
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    moreActive || moreOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    id="desktop-more-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute right-0 top-full z-50 w-56 pt-3"
                  >
                    <div className="divide-y divide-ivory/[0.07] overflow-hidden rounded-sm border border-ivory/10 bg-ink shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                      {MORE_NAV_ITEMS.map((n) => {
                        const active = isActive(n.to, n.end)
                        return (
                          <Link
                            key={n.to}
                            to={n.to}
                            onClick={() => setMoreOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={`block px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-150 ${
                              active ? 'text-gold' : 'text-ivory/75 hover:bg-ivory/5 hover:text-gold-soft'
                            }`}
                          >
                            {n.label}
                          </Link>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden lg:block">
              <Link to="/shop" className={buttonClass('gold', 'sm')}>
                Shop now
              </Link>
            </span>
            <button
              type="button"
              onClick={() => cart.open()}
              className="relative -mr-2 grid size-10 place-items-center text-ivory transition-colors duration-150 hover:text-gold"
              aria-label={`Open your order, ${count} bottle${count === 1 ? '' : 's'}`}
            >
              <ShoppingBag className="size-5" aria-hidden />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={lastAdded}
                    initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
                    animate={reduceMotion ? { scale: 1, opacity: 1 } : { scale: [0.8, 1.22, 1], opacity: 1 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold leading-[18px] text-ink"
                    aria-hidden
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-ink text-ivory xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between px-4 sm:px-6">
              <Logo tone="light" size="sm" />
              <button
                type="button"
                className="-mr-2 grid size-10 place-items-center"
                aria-label="Close menu"
                onClick={() => setMenu(false)}
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6" aria-label="Mobile">
              {NAV_ITEMS.map((n, i) => {
                const active = isActive(n.to, n.end)
                return (
                  <motion.div
                    key={n.to}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.03 * i, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <Link
                      to={n.to}
                      onClick={() => setMenu(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`group flex items-baseline justify-between border-b border-ivory/10 py-4 text-left font-serif text-3xl transition-colors duration-150 ${
                        active ? 'text-gold' : 'text-ivory hover:text-gold-soft'
                      }`}
                    >
                      {n.label}
                      <span
                        className="size-1.5 rounded-full bg-gold opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        aria-hidden
                      />
                    </Link>
                  </motion.div>
                )
              })}
            </nav>
            <div className="space-y-3 px-6 pb-8 pt-4">
              <WhatsAppLink
                href={quickMessage('I have a question about your fragrances.')}
                className="w-full"
                size="lg"
              >
                Chat on WhatsApp
              </WhatsAppLink>
              <p className="text-center text-xs text-ivory/55">
                {siteConfig.location} · Online boutique · Delivery across Cameroon
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
