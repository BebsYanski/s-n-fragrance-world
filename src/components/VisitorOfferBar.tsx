import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Tag, X } from 'lucide-react'
import { featuredVisitorDiscount } from '../lib/discounts'
import { offer, useOffer } from '../lib/offerStore'

/** Slim, dismissible site-wide bar for the active website visitor offer. */
export function VisitorOfferBar() {
  const location = useLocation()
  const { code, dismissed } = useOffer()
  const campaign = featuredVisitorDiscount()

  useEffect(() => {
    if (location.search) offer.claimFromSearch(location.search)
  }, [location.search])

  if (!campaign) return null
  if (dismissed === campaign.id) return null
  const applied = code === campaign.code

  return (
    <section aria-label="Website visitor offer" className="border-b border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-[1320px] items-center gap-2.5 px-4 py-2.5 sm:gap-3 sm:px-6 lg:px-10">
        <Tag className="hidden size-3.5 shrink-0 text-gold-deep sm:block" aria-hidden />
        <p className="min-w-0 flex-1 text-xs leading-snug text-body">
          {applied ? (
            <>
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Check className="size-3.5 text-gold-deep" aria-hidden />
                Offer applied
              </span>
              <span className="hidden sm:inline">
                {' '}
                — {campaign.percent}% off retail orders with code{' '}
                <span className="font-medium tracking-[0.08em] text-gold-deep">{campaign.code}</span>.
              </span>
              <span className="sm:hidden"> · {campaign.percent}% off</span>
            </>
          ) : (
            <>
              <span className="font-medium text-ink">{campaign.title}</span>
              <span className="hidden lg:inline"> — {campaign.description}</span>
              <span className="ml-1.5 font-medium tracking-[0.08em] text-gold-deep sm:ml-2">{campaign.code}</span>
            </>
          )}
        </p>
        {!applied && (
          <button
            type="button"
            onClick={() => offer.claim(campaign.code)}
            className="h-8 shrink-0 bg-ink px-3 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors duration-150 hover:bg-ink-3"
          >
            Apply offer
          </button>
        )}
        <Link
          to="/offers#website-offer"
          className="hidden shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-ink md:inline"
        >
          Details
        </Link>
        <button
          type="button"
          aria-label="Dismiss website offer"
          onClick={() => offer.dismiss(campaign.id)}
          className="-mr-1 grid size-8 shrink-0 place-items-center text-muted transition-colors duration-150 hover:text-ink"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </section>
  )
}
