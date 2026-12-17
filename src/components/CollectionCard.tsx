import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { collectionHref, type Collection } from '../data/collections'

export function CollectionCard({
  collection,
  aspect = 'aspect-[4/5]',
  tone = 'light',
}: {
  collection: Collection
  aspect?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <Link to={collectionHref(collection)} className="group block w-full text-left">
      <div className={`relative overflow-hidden bg-sand ${aspect}`}>
        <img
          src={collection.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className={`font-serif text-2xl leading-tight ${tone === 'dark' ? 'text-ivory' : 'text-ink'}`}>
            {collection.name}
          </h3>
          <p className={`mt-1 text-[13px] ${tone === 'dark' ? 'text-ivory/65' : 'text-muted'}`}>{collection.line}</p>
        </div>
        <ArrowUpRight
          className={`mt-1 size-5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
            tone === 'dark' ? 'text-gold' : 'text-gold-deep'
          }`}
          aria-hidden
        />
      </div>
    </Link>
  )
}
