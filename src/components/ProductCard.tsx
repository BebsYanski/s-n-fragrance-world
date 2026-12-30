import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { audienceLabel, describe, type Product, type SizeMl } from '../data/catalog'
import { fcfa, priceFor } from '../lib/pricing'
import { cart } from '../lib/cart'
import { ProductThumb } from './ProductThumb'

const defaultSizeFor = (product: Product): SizeMl => (product.sizes.includes(10) ? 10 : product.sizes[0]) as SizeMl

/** Product card: photo, name, category, short copy, sizes with live price, view and add. */
export function ProductCard({ product }: { product: Product }) {
  const [ml, setMl] = useState<SizeMl>(() => defaultSizeFor(product))
  const [added, setAdded] = useState(false)
  const href = `/fragrance/${product.id}`

  const add = () => {
    cart.add(product.id, ml, 1)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="product-card group flex h-full flex-col">
      <Link
        to={href}
        className="product-media relative block aspect-[4/5] w-full overflow-hidden bg-cream"
        aria-label={`View ${product.name}`}
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse') return
          const rect = event.currentTarget.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width
          const y = (event.clientY - rect.top) / rect.height
          event.currentTarget.style.setProperty('--spotlight-x', `${x * 100}%`)
          event.currentTarget.style.setProperty('--spotlight-y', `${y * 100}%`)
          event.currentTarget.style.setProperty('--tilt-x', `${((0.5 - y) * 5).toFixed(2)}deg`)
          event.currentTarget.style.setProperty('--tilt-y', `${((x - 0.5) * 7).toFixed(2)}deg`)
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty('--spotlight-x')
          event.currentTarget.style.removeProperty('--spotlight-y')
          event.currentTarget.style.removeProperty('--tilt-x')
          event.currentTarget.style.removeProperty('--tilt-y')
        }}
      >
        <div className="size-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]">
          <ProductThumb
            product={product}
            imgClassName="size-full object-cover"
            artClassName="mx-auto h-[76%] py-[8%]"
          />
        </div>
        <span className="absolute left-3 top-3 z-10 bg-ivory/90 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ink">
          {audienceLabel(product.audience)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="font-serif text-[22px] leading-tight text-ink">
          <Link to={href} className="transition-colors duration-150 hover:text-gold-deep">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted">
          {product.family ? `${product.family} · ` : ''}
          {describe(product)}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Size for ${product.name}`}>
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={ml === s}
                onClick={() => setMl(s)}
                className={`h-8 min-w-11 border px-2 text-[12px] tabular-nums transition-colors duration-150 ${
                  ml === s ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-body hover:border-ink/50'
                }`}
              >
                {s}ml
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <p className="text-base font-medium tabular-nums">{fcfa(priceFor(ml))}</p>
            <button
              type="button"
              onClick={add}
              className={`btn-shimmer inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-150 active:scale-[0.98] ${
                added ? 'bg-gold text-ink' : 'bg-ink text-ivory hover:bg-ink-3'
              }`}
            >
              {added ? (
                <>
                  <Check className="size-3.5" aria-hidden /> Added
                </>
              ) : (
                'Add to order'
              )}
            </button>
          </div>
          <Link
            to={href}
            className="mt-3 inline-block text-[11px] uppercase tracking-[0.16em] text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  )
}
