import { ArrowUpRight, Star } from 'lucide-react'
import { Reveal } from '../../components/Reveal'
import { WhatsAppLink } from '../../components/Buttons'
import { buttonClass } from '../../lib/buttonStyles'
import { siteConfig } from '../../data/config'
import { quickMessage } from '../../lib/whatsapp'

function Stars({ rating, labelled = true }: { rating: number; labelled?: boolean }) {
  const rounded = Math.round(rating)
  return (
    <span
      className="inline-flex items-center gap-0.5"
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? `${rating} out of 5 stars` : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden
          className={`size-3.5 ${n <= rounded ? 'fill-gold text-gold' : 'fill-transparent text-ink/20'}`}
        />
      ))}
    </span>
  )
}

/**
 * Shows real Google reviews transcribed from the business's review
 * screenshots, plus the current rating summary and Google review CTA.
 */
export function Testimonials() {
  const list = siteConfig.testimonials
  const summary = siteConfig.googleReviews
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="border-y border-ink/10 bg-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
        {list.length > 0 && (
          <>
            <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Google reviews</p>
                <h2 id="reviews-heading" className="mt-4 font-serif text-4xl font-medium sm:text-5xl">
                  In our clients' words
                </h2>
              </Reveal>
              <Reveal delay={0.05}>
                <a
                  href={summary.listingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read all ${summary.count} Google reviews for ${siteConfig.name} (rated ${summary.rating} out of 5)`}
                  className="group inline-flex items-center gap-4 self-start border-t border-ink/15 pt-4 transition-colors duration-200 hover:border-gold sm:self-auto sm:border-t-0 sm:pt-0"
                >
                  <span className="font-serif text-5xl font-medium leading-none tabular-nums">{summary.rating}</span>
                  <span>
                    <Stars rating={summary.rating} labelled={false} />
                    <span className="mt-1.5 flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 group-hover:text-ink">
                      From {summary.count} Google reviews
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </span>
                  </span>
                </a>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {list.map((t, i) => (
                <Reveal key={t.name + i} delay={Math.min(i * 0.04, 0.2)} className="h-full">
                  <figure className="flex h-full flex-col border-t border-ink/15 pt-6">
                    <Stars rating={t.rating} />
                    <blockquote className="mt-4 font-serif text-xl leading-snug text-ink sm:text-[22px]">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-5 text-sm text-muted">
                      <span className="font-medium text-ink/80">{t.name}</span>
                      <span aria-hidden> · </span>
                      <span>{t.source} review</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <Reveal
          className={`mx-auto max-w-2xl text-center ${list.length > 0 ? 'mt-20 border-t border-ink/10 pt-14' : ''}`}
        >
          {list.length === 0 && (
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Google reviews</p>
          )}
          <h2
            id={list.length > 0 ? undefined : 'reviews-heading'}
            className={`${list.length > 0 ? '' : 'mt-4 '}font-serif text-4xl font-medium sm:text-5xl`}
          >
            {list.length > 0 ? 'Wear something you love?' : 'Loved your fragrance?'}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-body">
            Your experience matters. Shopped with us before? Leave a review on Google and help someone else find their
            signature scent — or send us your feedback on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={siteConfig.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('ink', 'md')}
            >
              <Star className="size-4 fill-current" aria-hidden />
              Leave a Google review
            </a>
            <WhatsAppLink href={quickMessage("I'd like to share feedback about my fragrance.")} variant="outline-dark">
              Share feedback on WhatsApp
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
