import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import SmartImage from './SmartImage.jsx'
import Rating from './Rating.jsx'
import StockBadge from './StockBadge.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { formatNaira } from '../utils/format.js'
import { getCategory } from '../data/categories.js'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const saved = isWishlisted(product.id)
  const soldOut = product.stock === 'Out of Stock'
  const url = `/product/${product.id}`

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl">
        <Link to={url} aria-label={product.name} className="block">
          <SmartImage
            src={product.images[0].replace('w=1400', 'w=700')}
            alt={product.name}
            className="aspect-[4/5]"
            imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.isNew && <span className="rounded-full bg-ivory px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-charcoal">New</span>}
          {product.oldPrice && <span className="rounded-full bg-walnut px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ivory">Sale</span>}
          {soldOut && <span className="rounded-full bg-charcoal px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ivory">Sold out</span>}
        </div>

        <button
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 backdrop-blur transition hover:scale-105 hover:bg-ivory"
        >
          <Heart className={`h-4 w-4 transition ${saved ? 'fill-walnut text-walnut' : 'text-charcoal'}`} />
        </button>

        {/* Quick actions: always visible on touch screens, revealed on hover for desktop */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button
            onClick={() => addToCart(product)}
            disabled={soldOut}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal/95 px-3 py-3 text-xs font-semibold text-ivory backdrop-blur transition hover:bg-walnut disabled:bg-charcoal/60"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {soldOut ? 'Sold Out' : 'Add to Cart'}
          </button>
          <Link
            to={url}
            aria-label={`View details for ${product.name}`}
            className="flex items-center justify-center gap-1.5 rounded-full bg-ivory/95 px-3.5 py-3 text-xs font-semibold text-charcoal backdrop-blur transition hover:bg-ivory"
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Details</span>
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">{getCategory(product.category)?.name}</p>
          <StockBadge stock={product.stock} />
        </div>
        <Link to={url} className="mt-1.5">
          <h3 className="font-serif text-lg leading-snug text-charcoal transition group-hover:text-walnut">{product.name}</h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-stone">{product.short}</p>
        <div className="mt-2">
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-semibold text-charcoal">{formatNaira(product.price)}</span>
          {product.oldPrice && <span className="text-sm text-stone line-through">{formatNaira(product.oldPrice)}</span>}
        </div>
      </div>
    </article>
  )
}
