import { Link } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { Reveal } from '../../components/Reveal'
import { PRODUCTS } from '../../data/catalog'

export function Featured({ count = 4 }: { count?: number }) {
  const featured = PRODUCTS.filter((p) => p.featured).sort((a, b) => a.popularity - b.popularity)
  const list = (
    featured.length >= count
      ? featured
      : [...featured, ...PRODUCTS.filter((p) => !p.featured).sort((a, b) => a.popularity - b.popularity)]
  ).slice(0, count)

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-serif text-4xl font-medium sm:text-5xl lg:col-span-7">Featured fragrances</h2>
          <p className="text-[15px] leading-relaxed text-body lg:col-span-5">
            Pick a size on any card and add it straight to your order — or open a fragrance for every detail.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.04} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/shop"
            className="inline-flex h-12 items-center border border-ink/25 px-8 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-150 hover:border-ink"
          >
            Shop all {PRODUCTS.length} fragrances
          </Link>
        </div>
      </div>
    </section>
  )
}
