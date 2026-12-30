import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, MessageCircle } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'

import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'
import { WhatsAppLink } from '../components/Buttons'
import { buttonClass } from '../lib/buttonStyles'
import { siteConfig } from '../data/config'
import { IMAGES } from '../data/images'
import { validateOfferCode } from '../lib/discounts'
import { useOffer } from '../lib/offerStore'
import {
  CUSTOM_BLEND_SIZES,
  INTENSITIES,
  OCCASIONS,
  SCENT_FAMILIES,
  buildCustomBlendMessage,
  type CustomBlendSize,
} from '../lib/customBlend'
import { quickMessage, whatsappLink } from '../lib/whatsapp'
import { usePageMeta } from '../lib/seo'

const field =
  'h-12 w-full border border-ink/15 bg-ivory px-4 text-[15px] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-taupe focus:border-ink focus:bg-white focus:ring-1 focus:ring-gold/40'

const STEPS = [
  {
    title: 'Tell us your brief',
    body: 'Use the request form to share the scent families you enjoy, the occasion and whether you would like a 30ml or 50ml bottle.',
  },
  {
    title: 'We reply on WhatsApp',
    body: 'We review your request with you on WhatsApp and confirm what we can create, the price and availability. Nothing is confirmed yet.',
  },
  {
    title: 'Confirm, pay & receive',
    body: 'Once you are happy with the details, pay by MTN Mobile Money or Orange Money. Choose Saturday delivery or pickup in Buea.',
  },
]

export default function CustomBlends() {
  usePageMeta(
    'Custom Blends on Request',
    'Request a custom S & N Fragrance World perfume-oil blend in 30ml or 50ml. Share the scents you love, the occasion and your preferred strength — we confirm the blend, price and availability on WhatsApp.',
  )

  return (
    <PageShell>
      {/* Hero */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">Custom blends · On request</p>
            <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
              A scent that is
              <span className="block italic text-gold-soft">unmistakably you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ivory/80">
              Looking for something beyond our catalogue? Tell us the scents you love, the occasion and whether you
              would like a 30ml or 50ml bottle. We take it from there with you on WhatsApp — and confirm everything
              before you pay.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#request" className={buttonClass('gold', 'lg')}>
                Start your request
              </a>
              <WhatsAppLink
                href={quickMessage('I have a question about custom blends.')}
                variant="outline-light"
                size="lg"
              >
                Ask on WhatsApp
              </WhatsAppLink>
            </div>
            <dl className="mt-12 grid grid-cols-1 gap-5 border-t border-ivory/15 pt-6 sm:grid-cols-3">
              <Fact label="Bottle sizes" value="30ml & 50ml" />
              <Fact label="Availability" value="On request" />
              <Fact label="Ordering" value="WhatsApp" />
            </dl>
          </div>
          <Reveal className="lg:col-span-5" delay={0.05}>
            <img
              src={IMAGES.welcome}
              alt="A 50ml Custom Blend S & N perfume oil bottle on a mirrored stand beside pink roses and a green S & N gift bag"
              className="mx-auto aspect-[4/5] w-full max-w-[430px] object-cover"
              fetchPriority="high"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-ink/10 bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
          <h2 className="font-serif text-4xl font-medium leading-tight sm:text-5xl">
            How a custom blend <span className="italic text-gold-deep">comes together.</span>
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05} className="border-t border-ink/15 pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">0{i + 1}</p>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{step.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-2xl border-l-2 border-gold pl-4 text-sm leading-relaxed text-body">
            Custom blends are quoted individually. We confirm the blend, price and availability on WhatsApp before you
            pay, and nothing is confirmed until S &amp; N replies.
          </p>
        </div>
      </section>

      <CustomBlendRequest />

      {/* Cross-links */}
      <section className="border-t border-ink/10 bg-cream">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <h2 className="font-serif text-3xl leading-tight">Not sure where to start?</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-body">
              Browse our 26 fragrances or tell us what you usually enjoy and we will suggest a few to try.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/shop" className={buttonClass('ink', 'md')}>
              Browse fragrances
            </Link>
            <Link to="/contact" className={buttonClass('outline-dark', 'md')}>
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">{label}</dt>
      <dd className="mt-1 text-ivory">{value}</dd>
    </div>
  )
}

function CustomBlendRequest() {
  const { code } = useOffer()
  const [name, setName] = useState('')
  const [families, setFamilies] = useState<string[]>([])
  const [loves, setLoves] = useState('')
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0])
  const [intensity, setIntensity] = useState<string>(INTENSITIES[1])
  const [size, setSize] = useState<CustomBlendSize | null>(null)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [sent, setSent] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  const activeOfferCode = code && validateOfferCode(code).ok ? code : undefined
  const message = useMemo(
    () =>
      buildCustomBlendMessage({
        name,
        families,
        loves,
        occasion,
        intensity,
        size,
        notes,
        offerCode: activeOfferCode,
      }),
    [name, families, loves, occasion, intensity, size, notes, activeOfferCode],
  )

  const scentMissing = families.length === 0 && !loves.trim()
  const scentError = submitted && scentMissing
  const sizeError = submitted && !size

  const toggleFamily = (family: string) => {
    setFamilies((prev) => (prev.includes(family) ? prev.filter((x) => x !== family) : [...prev, family]))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setSent(false)
    if (scentMissing || !size) return
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 1800)
    } catch {
      setCopyState('error')
    }
  }

  return (
    <section id="request" className="scroll-mt-24">
      <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">Your request</p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Tell us what you have in mind.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-body">
              Fill in as much as you can — there are no wrong answers. When you submit, WhatsApp opens with your request
              written out so you can review it and send it to us.
            </p>

            <form onSubmit={submit} className="mt-10 bg-cream p-6 sm:p-10" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" hint="Optional">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={field}
                    autoComplete="name"
                    placeholder="e.g. Ngozi"
                  />
                </Field>

                <Field label="Occasion">
                  <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className={field}>
                    {OCCASIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <fieldset className="mt-6" aria-describedby={scentError ? 'blend-scent-error' : undefined}>
                <legend className="text-sm font-medium">
                  What scent families do you enjoy?{' '}
                  <span className="font-normal text-muted">Choose any that appeal</span>
                </legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {SCENT_FAMILIES.map((family) => {
                    const checked = families.includes(family)
                    return (
                      <label
                        key={family}
                        className={`flex cursor-pointer items-center gap-2.5 border px-3 py-2.5 text-sm transition-colors duration-150 ${
                          checked ? 'border-ink bg-ivory' : 'border-ink/15 bg-ivory/60 hover:border-ink/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleFamily(family)}
                          className="size-4 accent-[#16130f]"
                        />
                        {family}
                      </label>
                    )
                  })}
                </div>
                {scentError && (
                  <p id="blend-scent-error" role="alert" className="mt-2 text-xs text-danger">
                    Choose at least one scent family or tell us something you already love below.
                  </p>
                )}
              </fieldset>

              <div className="mt-6">
                <Field label="Fragrances or notes you already love" hint="Optional, but helpful">
                  <textarea
                    value={loves}
                    onChange={(e) => setLoves(e.target.value)}
                    rows={3}
                    className={`${field} h-auto py-3`}
                    placeholder="e.g. a perfume you wear often, or notes like vanilla, fresh citrus or soft wood"
                    aria-invalid={scentError}
                  />
                </Field>
              </div>

              <fieldset className="mt-6" aria-describedby={sizeError ? 'blend-size-error' : undefined}>
                <legend className="text-sm font-medium">Bottle size</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {CUSTOM_BLEND_SIZES.map((s) => (
                    <label
                      key={s}
                      className={`flex cursor-pointer items-center gap-3 border px-4 py-3.5 transition-colors duration-150 ${
                        size === s ? 'border-ink bg-ivory' : 'border-ink/15 bg-ivory/60 hover:border-ink/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="blend-size"
                        checked={size === s}
                        onChange={() => setSize(s)}
                        className="mt-0.5 accent-[#16130f]"
                      />
                      <span>
                        <span className="block font-serif text-2xl leading-none">{s}ml</span>
                        <span className="mt-1 block text-xs text-muted">Custom blend on request</span>
                      </span>
                    </label>
                  ))}
                </div>
                {sizeError && (
                  <p id="blend-size-error" role="alert" className="mt-2 text-xs text-danger">
                    Choose a bottle size — 30ml or 50ml.
                  </p>
                )}
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Strength / presence">
                  <select value={intensity} onChange={(e) => setIntensity(e.target.value)} className={field}>
                    {INTENSITIES.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Anything else?" hint="Optional">
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className={`${field} h-auto py-3`}
                    placeholder="Scents to avoid, sensitivities, or a note for us"
                  />
                </Field>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-relaxed text-muted">
                  Sending this opens WhatsApp with your request. Nothing is confirmed or charged until S &amp; N
                  replies.
                </p>
                <button type="submit" className={`${buttonClass('whatsapp', 'lg')} w-full sm:w-auto`}>
                  <MessageCircle className="size-4" aria-hidden /> Send request on WhatsApp
                </button>
              </div>
              {sent && (
                <p role="status" className="mt-4 flex items-start gap-2 text-sm text-body">
                  <Check className="mt-0.5 size-4 shrink-0 text-whatsapp" aria-hidden />
                  WhatsApp should have opened with your request. If it didn&apos;t, copy the preview message or message
                  us on {siteConfig.contact.whatsappDisplay}.
                </p>
              )}
            </form>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-ink p-6 text-ivory sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold">WhatsApp preview</p>
              <h2 className="mt-2 font-serif text-3xl">Your request</h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">
                This is what will open in WhatsApp. Nothing is sent until you press send there.
              </p>
              <pre
                className="mt-5 max-h-[420px] overflow-auto whitespace-pre-wrap bg-ink-3 p-4 font-sans text-xs leading-relaxed text-ivory/85"
                aria-label="WhatsApp message preview"
                tabIndex={0}
              >
                {message}
              </pre>
              <button
                type="button"
                onClick={copyMessage}
                className={`${buttonClass('outline-light', 'md')} mt-4 w-full`}
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="size-4" aria-hidden /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden /> {copyState === 'error' ? 'Could not copy' : 'Copy message'}
                  </>
                )}
              </button>
            </div>
            <div className="mt-4 border border-ink/10 p-5 text-sm text-body">
              <p className="font-medium text-ink">What happens next?</p>
              <p className="mt-1 leading-relaxed">
                We reply on WhatsApp to confirm what we can create, the price and availability. Payment comes only after
                you confirm.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  )
}
