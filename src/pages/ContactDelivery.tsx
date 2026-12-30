import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Phone, Plus, Star, Store, Truck } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'

import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { WhatsAppLink } from '../components/Buttons'
import { buttonClass } from '../lib/buttonStyles'
import { siteConfig } from '../data/config'
import { fcfa } from '../lib/pricing'
import { quickMessage, whatsappLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'

export default function ContactDelivery() {
  usePageMeta(
    'Contact, Delivery & Payment',
    'Contact S & N Fragrance World on WhatsApp, read our delivery and pickup terms for Buea and Cameroon, see Mobile Money payment details and browse the FAQ.',
  )
  const [faq, setFaq] = useState<number>(0)
  const c = siteConfig.contact

  return (
    <PageShell>
      {/* Contact */}
      <section className="mx-auto grid max-w-[1320px] gap-14 px-5 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-5">
          <h1 className="font-serif text-5xl font-medium leading-[1.02] sm:text-6xl">
            We'd love to <span className="italic text-gold-deep">hear from you.</span>
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-body">
            Questions about a fragrance, your order or delivery? WhatsApp is the quickest way to reach us.
          </p>
          <WhatsAppLink href={quickMessage('I have a question.')} size="lg" className="mt-8 w-full sm:w-auto">
            Chat on WhatsApp
          </WhatsAppLink>

          <dl className="mt-12 space-y-6 border-t border-ink/10 pt-8 text-[15px]">
            <Item icon={<MapPin className="size-4" aria-hidden />} label={siteConfig.name}>
              {siteConfig.location}
              <span className="block text-sm text-muted">Online boutique — no walk-in store</span>
            </Item>
            <Item icon={<Phone className="size-4" aria-hidden />} label="Phone & WhatsApp">
              <a
                href={`https://wa.me/${c.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-gold-deep"
              >
                WhatsApp · {c.whatsappDisplay}
              </a>
              {c.phones.map((p) => (
                <a key={p} href={`tel:+237${p.replace(/\s/g, '')}`} className="block hover:text-gold-deep">
                  Call · {p}
                </a>
              ))}
            </Item>
            <Item label="Follow us">
              {siteConfig.social.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-gold-deep"
                >
                  {s.label} · {s.handle}
                </a>
              ))}
            </Item>
            <Item icon={<Star className="size-4" aria-hidden />} label="Reviews">
              <a href={siteConfig.reviewUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-deep">
                Leave a review on Google
              </a>
            </Item>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <InquiryForm />
        </div>
      </section>

      {/* Delivery */}
      <section id="delivery" className="scroll-mt-24 bg-ink text-ivory">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:col-span-7">
              Delivery &amp; pickup
            </h2>
            <p className="text-[16px] leading-relaxed text-ivory/70 lg:col-span-5">{siteConfig.delivery.summary}</p>
          </div>

          <div className="mt-12 grid gap-px bg-ivory/15 lg:grid-cols-3">
            {siteConfig.delivery.zones.map((z) => (
              <div key={z.id} className="bg-ink p-6 sm:p-8">
                <Truck className="size-5 text-gold" aria-hidden />
                <h3 className="mt-5 font-serif text-2xl">{z.label}</h3>
                <p className="mt-3 font-serif text-4xl tabular-nums text-gold-soft">{fcfa(z.fee)}</p>
                <p className="mt-3 text-sm text-ivory/65">{z.note}</p>
              </div>
            ))}
            <div className="bg-ink p-6 sm:p-8">
              <Store className="size-5 text-gold" aria-hidden />
              <h3 className="mt-5 font-serif text-2xl">Pickup point</h3>
              <p className="mt-3 font-serif text-4xl text-gold-soft">Free</p>
              <p className="mt-3 text-sm text-ivory/65">
                {siteConfig.pickup.location}
                <br />
                {siteConfig.pickup.days}, {siteConfig.pickup.hours}
              </p>
              <p className="mt-2 text-xs text-ivory/60">{siteConfig.pickup.note}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Delivery terms</h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ivory/75">
                {siteConfig.delivery.terms.map((t) => (
                  <li key={t} className="border-l border-gold/50 pl-4">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">When it arrives</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory/75">
                Deliveries go out on {siteConfig.delivery.days.toLowerCase()}. {siteConfig.delivery.estimatedPeriod}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory/75">
                S &amp; N Fragrance World is an online boutique — we do not have a walk-in store. Pickup is a courtesy
                point for customers who prefer to collect their order in person.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Payment */}
      <section id="payment" className="scroll-mt-24 mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-4xl font-medium">Payment</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">{siteConfig.payment.note}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {siteConfig.payment.methods.map((m) => (
              <div key={m.id} className="border-t-2 border-ink pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">{m.label}</p>
                <p className="mt-3 font-serif text-3xl tabular-nums">{m.number}</p>
                <p className="mt-1 text-sm text-body">{m.name}</p>
                {m.merchantCode && (
                  <p className="mt-3 text-sm text-muted">
                    Merchant code <span className="font-medium text-ink">{m.merchantCode}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 border-t border-ink/10 bg-cream">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-4xl font-medium leading-tight sm:text-5xl">Questions, answered</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/sizes-prices" className={buttonClass('outline-dark')}>
                See sizes &amp; prices
              </Link>
              <Link to="/custom-blends" className={buttonClass('outline-dark')}>
                Custom blends
              </Link>
            </div>
          </div>
          <ul className="border-t border-ink/15 lg:col-span-7 lg:col-start-6">
            {siteConfig.faq.map((f, i) => {
              const open = faq === i
              return (
                <li key={f.q} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setFaq(open ? -1 : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="font-serif text-xl leading-snug transition-colors duration-150 group-hover:text-gold-deep sm:text-2xl">
                        {f.q}
                      </span>
                      <Plus
                        className={`size-5 shrink-0 text-gold-deep transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                          open ? 'rotate-45' : ''
                        }`}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-button-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-6 text-[15px] leading-relaxed text-body">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </PageShell>
  )
}

function Item({ icon, label, children }: { icon?: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 w-4 shrink-0 text-gold-deep">{icon}</span>
      <div>
        <dt className="text-[11px] uppercase tracking-[0.2em] text-muted">{label}</dt>
        <dd className="mt-1 text-ink">{children}</dd>
      </div>
    </div>
  )
}

/** No backend: the form composes a WhatsApp message. Swap `submit` for an API call later. */
function InquiryForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState('Choosing a fragrance')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState(false)
  const field =
    'h-12 w-full border border-ink/15 bg-ivory px-4 text-[15px] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-taupe focus:border-ink focus:bg-white focus:ring-1 focus:ring-gold/40'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!msg.trim()) {
      setError(true)
      return
    }
    const text = `Hello ${siteConfig.name}!\n\nTopic: ${topic}\n${name ? `Name: ${name}\n` : ''}${
      phone ? `Phone: ${phone}\n` : ''
    }\n${msg.trim()}`
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <Reveal>
      <form onSubmit={submit} className="bg-cream p-6 sm:p-10" noValidate>
        <h2 className="font-serif text-3xl">Send us a message</h2>
        <p className="mt-2 text-sm text-muted">We'll reply on WhatsApp.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Phone</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={field}
              inputMode="tel"
              autoComplete="tel"
              placeholder="6XX XXX XXX"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-medium">What is it about?</span>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
              <option>Choosing a fragrance</option>
              <option>An order I placed</option>
              <option>Delivery or pickup</option>
              <option>Gifts or bulk orders</option>
              <option>Wholesale or starter kits</option>
              <option>Custom blends</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-medium">Message</span>
            <textarea
              value={msg}
              onChange={(e) => {
                setMsg(e.target.value)
                setError(false)
              }}
              rows={5}
              className={`${field} h-auto py-3`}
              aria-invalid={error}
              aria-describedby={error ? 'message-error' : undefined}
            />
            {error && (
              <span id="message-error" role="alert" className="mt-1.5 block text-xs text-danger">
                Please write a short message.
              </span>
            )}
          </label>
        </div>
        <button type="submit" className={`${buttonClass('ink', 'lg')} mt-8 w-full sm:w-auto`}>
          Send via WhatsApp
        </button>
      </form>
    </Reveal>
  )
}
