import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, ShoppingBag, Truck, ShieldCheck, RefreshCcw, ChevronDown, Check, Ruler, Layers, Sparkles } from 'lucide-react'
import SmartImage from '../components/SmartImage.jsx'
import Rating from '../components/Rating.jsx'
import StockBadge from '../components/StockBadge.jsx'
import QuantitySelector from '../components/QuantitySelector.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import NotFound from './NotFound.jsx'
import { getProduct, getRelated } from '../data/products.js'
import { getCategory } from '../data/categories.js'
import { useStore } from '../context/StoreContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatNaira } from '../utils/format.js'
import { FREE_DELIVERY_THRESHOLD } from '../utils/pricing.js'

function Accordion({ icon: Icon, title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-line">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 py-5 text-left">
        <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider">
          <Icon className="h-4 w-4 text-olive" strokeWidth={1.6} /> {title}
        </span>
        <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="animate-fade-in pb-5 text-sm leading-relaxed text-stone">{children}</div>}
    </div>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const product = getProduct(id)
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const toast = useToast()
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [colour, setColour] = useState(product?.colours?.[0]?.name)

  // Reset selections when navigating between products.
  useEffect(() => {
    setActive(0)
    setQty(1)
    setColour(product?.colours?.[0]?.name)
  }, [id, product])

  useEffect(() => {
    if (product) document.title = `${product.name} — HOMORA`
    return () => {
      document.title = 'HOMORA — Live Beautifully. Live HOMORA.'
    }
  }, [product])

  if (!product) return <NotFound />

  const category = getCategory(product.category)
  const saved = isWishlisted(product.id)
  const soldOut = product.stock === 'Out of Stock'
  const related = getRelated(product, 4)

  return (
    <>
      <div className="container-x pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone">
          <Link to="/" className="hover:text-charcoal">Home</Link>/
          <Link to="/shop" className="hover:text-charcoal">Shop</Link>/
          <Link to={`/shop?category=${category.slug}`} className="hover:text-charcoal">{category.name}</Link>/
          <span className="text-charcoal">{product.name}</span>
        </nav>
      </div>

      <section className="container-x grid gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-12">
        {/* Gallery */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative">
            <SmartImage key={product.images[active]} src={product.images[active]} alt={`${product.name} — image ${active + 1}`} className="aspect-[4/5] rounded-2xl sm:aspect-square" eager />
            {product.oldPrice && (
              <span className="absolute left-4 top-4 rounded-full bg-walnut px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-ivory">
                Save {formatNaira(product.oldPrice - product.price)}
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === active}
                  className={`overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-ivory transition ${i === active ? 'ring-walnut' : 'ring-transparent opacity-70 hover:opacity-100'}`}
                >
                  <SmartImage src={src.replace('w=1400', 'w=300')} alt="" className="aspect-square" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="eyebrow">{category.name}</p>
          <h1 className="mt-3 text-4xl leading-[1.08] sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Rating value={product.rating} reviews={product.reviews} size="md" />
            <StockBadge stock={product.stock} />
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-semibold">{formatNaira(product.price)}</span>
            {product.oldPrice && <span className="text-lg text-stone line-through">{formatNaira(product.oldPrice)}</span>}
          </div>
          <p className="mt-1 text-xs text-stone">VAT inclusive · {product.price >= FREE_DELIVERY_THRESHOLD ? 'Free delivery' : 'Delivery calculated at checkout'}</p>

          <p className="mt-6 leading-relaxed text-stone">{product.description}</p>

          {product.colours?.length > 0 && (
            <div className="mt-8">
              <p className="mb-3 text-sm">
                <span className="font-semibold">Colour:</span> <span className="text-stone">{colour}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colours.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColour(c.name)}
                    aria-label={`Select colour ${c.name}`}
                    aria-pressed={colour === c.name}
                    title={c.name}
                    className={`relative h-11 w-11 rounded-full ring-2 ring-offset-2 ring-offset-ivory transition ${colour === c.name ? 'ring-walnut' : 'ring-line hover:ring-sand'}`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {colour === c.name && <Check className="absolute inset-0 m-auto h-4 w-4 text-ivory mix-blend-difference" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuantitySelector value={qty} onChange={setQty} />
            <button onClick={() => addToCart(product, qty, colour)} disabled={soldOut} className="btn-primary flex-1">
              <ShoppingBag className="h-4 w-4" /> {soldOut ? 'Out of Stock' : `Add to Cart — ${formatNaira(product.price * qty)}`}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`btn border ${saved ? 'border-walnut bg-walnut/5 text-walnut' : 'border-charcoal/25 hover:border-charcoal'} px-5`}
            >
              <Heart className={`h-4 w-4 ${saved ? 'fill-walnut' : ''}`} />
              <span className="sm:hidden lg:inline">{saved ? 'Saved' : 'Wishlist'}</span>
            </button>
          </div>
          {soldOut && (
            <button
              onClick={() => toast(`We will let you know as soon as ${product.name} is back in stock.`, 'info')}
              className="mt-3 text-sm font-semibold underline underline-offset-4"
            >
              Notify me when available
            </button>
          )}

          <ul className="mt-8 grid gap-3 rounded-2xl bg-sand-light/60 p-5 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><Truck className="h-4 w-4 shrink-0 text-olive" /> Nationwide delivery</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 shrink-0 text-olive" /> 2-year warranty</li>
            <li className="flex items-center gap-2"><RefreshCcw className="h-4 w-4 shrink-0 text-olive" /> 14-day returns</li>
          </ul>

          <div className="mt-8 border-t border-line">
            <Accordion icon={Layers} title="Materials" defaultOpen>
              {product.materials}
            </Accordion>
            <Accordion icon={Ruler} title="Dimensions">
              {product.dimensions}
            </Accordion>
            <Accordion icon={Sparkles} title="Care instructions">
              <ul className="list-disc space-y-1 pl-5">
                {product.care.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion icon={Truck} title="Delivery & returns">
              Lagos deliveries arrive in 2–4 working days, other states in 4–8 working days. White-glove assembly is included on large items. Unused items can be returned within 14 days of delivery in original packaging.
            </Accordion>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Complete the look" title="You may also like" linkLabel={`More ${category.name}`} linkTo={`/shop?category=${category.slug}`} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
