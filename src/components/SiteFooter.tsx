import { Link } from 'react-router-dom'
import { MapPin, Phone, Star } from 'lucide-react'
import { Logo } from './Logo'
import { WhatsAppLink } from './Buttons'
import { siteConfig } from '../data/config'
import { quickMessage } from '../lib/whatsapp'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1320px] px-5 pb-24 pt-16 sm:px-6 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <Logo tone="light" size="md" tagline />
            <p className="mt-6 font-serif text-2xl italic leading-snug text-ivory/90">{siteConfig.statement}</p>
            <p className="mt-3 text-sm leading-relaxed text-ivory/60">
              Affordable luxury. Personal expression. Lasting impressions. An online fragrance boutique in{' '}
              {siteConfig.location}, delivering across the country.
            </p>
            <WhatsAppLink href={quickMessage('I would like some help choosing a fragrance.')} className="mt-6">
              Chat with us
            </WhatsAppLink>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Shop</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <FooterLink to="/shop">All fragrances</FooterLink>
              <FooterLink to="/shop?audience=women">For Her</FooterLink>
              <FooterLink to="/shop?audience=men">For Him</FooterLink>
              <FooterLink to="/shop?audience=unisex">Unisex</FooterLink>
              <FooterLink to="/collections">Collections</FooterLink>
              <FooterLink to="/offers">Special offers</FooterLink>
              <FooterLink to="/custom-blends">Custom blends</FooterLink>
              <FooterLink to="/wholesale">Wholesale &amp; starter kits</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Help</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <FooterLink to="/sizes-prices">Sizes &amp; prices</FooterLink>
              <FooterLink to="/contact#delivery">Delivery &amp; pickup</FooterLink>
              <FooterLink to="/contact#payment">Payment methods</FooterLink>
              <FooterLink to="/contact#faq">FAQ</FooterLink>
              <FooterLink to="/offers#website-offer">Website visitor offer</FooterLink>
              <FooterLink to="/order">Review your order</FooterLink>
              <FooterLink to="/about">About us</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <span>
                  {siteConfig.location}
                  <span className="block text-xs text-ivory/60">Online boutique · no walk-in store</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <span>
                  {siteConfig.contact.phones.map((p) => (
                    <a key={p} href={`tel:+237${p.replace(/\s/g, '')}`} className="block hover:text-gold-soft">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
              {siteConfig.social.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft">
                    <span className="text-ivory/60">{s.label} · </span>
                    {s.handle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold-soft hover:text-gold"
                >
                  <Star className="size-3.5 fill-current" aria-hidden />
                  Leave a Google review
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-6 text-xs leading-relaxed text-ivory/60">
          <p className="max-w-3xl">{siteConfig.catalogueNotice}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
            <p>
              © {year} {siteConfig.name}. {siteConfig.tagline}.
            </p>
            <p>Orders are confirmed by S &amp; N on WhatsApp.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="inline-block text-ivory/70 transition-[color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:translate-x-0.5 hover:text-gold-soft"
      >
        {children}
      </Link>
    </li>
  )
}
