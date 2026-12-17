import { Link } from 'react-router-dom'
import { CollectionCard } from '../../components/CollectionCard'
import { Reveal } from '../../components/Reveal'
import { COLLECTIONS } from '../../data/collections'

export function CollectionsRow() {
  const list = COLLECTIONS.filter((c) => c.visible && c.onHome)
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-serif text-4xl font-medium sm:text-5xl">Shop by collection</h2>
          <Link
            to="/collections"
            className="self-start text-[12px] font-medium uppercase tracking-[0.16em] text-ink underline underline-offset-[6px] sm:self-auto"
          >
            All collections
          </Link>
        </div>

        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {list.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.04} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <CollectionCard collection={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
