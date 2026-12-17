import { Star } from 'lucide-react'
import { Reveal } from '../../components/Reveal'
import { WhatsAppLink } from '../../components/Buttons'
import { buttonClass } from '../../lib/buttonStyles'
import { siteConfig } from '../../data/config'
import { quickMessage } from '../../lib/whatsapp'

/**
 * Shows real testimonials from siteConfig.testimonials. Until the business
 * supplies them, the section invites customers to leave a Google review.
 */
export function Testimonials() {
  const list = siteConfig.testimonials
  return (
    <section className="border-y border-ink/10 bg-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
        {list.length > 0 && (
          <>
            <h2 className="font-serif text-4xl font-medium sm:text-5xl">In our clients' words</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {list.map((t, i) => (
                <Reveal key={t.name + i} delay={i * 0.05}>
                  <figure className="border-t border-ink/15 pt-6">
                    <blockquote className="font-serif text-2xl leading-snug">“{t.quote}”</blockquote>
                    <figcaption className="mt-5 text-sm text-muted">
                      {t.name}
                      {t.location ? ` · ${t.location}` : ''}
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
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Google reviews</p>
          <h2 className="mt-4 font-serif text-4xl font-medium sm:text-5xl">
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
