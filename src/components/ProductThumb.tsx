import type { Product } from '../data/catalog'
import { productImage } from '../data/images'
import { BottleArt } from './BottleArt'

/** Real product photograph when available, otherwise the illustrated bottle. */
export function ProductThumb({
  product,
  imgClassName = '',
  artClassName = '',
  eager = false,
}: {
  product: Product
  imgClassName?: string
  artClassName?: string
  eager?: boolean
}) {
  const src = productImage(product.id)
  if (src) {
    return (
      <img
        src={src}
        alt={`${product.name} — S & N Fragrance World perfume oil`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={imgClassName}
      />
    )
  }
  return <BottleArt tint={product.tint} shape={product.audience} className={artClassName} />
}
