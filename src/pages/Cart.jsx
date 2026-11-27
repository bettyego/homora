import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, Trash2, ArrowRight, Heart, Lock } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import QuantitySelector from '../components/QuantitySelector.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { Totals } from '../components/OrderSummary.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { formatNaira } from '../utils/format.js'
import { DELIVERY_ZONES, zoneForState } from '../utils/pricing.js'
import { NIGERIAN_STATES } from '../data/nigeria.js'
import { products } from '../data/products.js'

export default function Cart() {
  const navigate = useNavigate()
  const {
    cartItems, cartCount, subtotal, delivery, total, updateQty, removeFromCart, clearCart,
    deliveryState, setDeliveryState, toggleWishlist, isWishlisted,
  } = useStore()

  if (!cartItems.length) {
    const picks = products.filter((p) => p.bestseller).slice(0, 4)
    return (
      <>
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          text="Looks like you haven't added anything yet. Explore our collections and find pieces that make your space feel like home."
          actionLabel="Start Shopping"
        />
        <section className="container-x border-t border-line pb-24 pt-16">
          <h2 className="mb-10 text-center text-3xl">Customer favourites</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {picks.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </>
    )
  }

  const zone = zoneForState(deliveryState)

  const moveToWishlist = (line) => {
    if (!isWishlisted(line.id)) toggleWishlist(line.product)
    removeFromCart(line.key)
  }

  return (
    <>
      <PageHeader title="Your Cart" description={`${cartCount} ${cartCount === 1 ? 'item' : 'items'} ready for checkout.`} crumbs={[{ label: 'Cart' }]} />

      <div className="container-x grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_380px] lg:gap-14">
        <div>
          <div className="hidden grid-cols-[1fr_140px_120px] gap-4 border-b border-line pb-3 text-xs font-semibold uppercase tracking-wider text-stone md:grid">
            <span>Product</span>
            <span>Quantity</span>
            <span className="text-right">Total</span>
          </div>
          <ul className="divide-y divide-line">
            {cartItems.map((l) => (
              <li key={l.key} className="grid grid-cols-[88px_1fr] gap-4 py-6 sm:grid-cols-[112px_1fr] md:grid-cols-[112px_1fr_140px_120px] md:items-center">
                <Link to={`/product/${l.id}`} className="overflow-hidden rounded-xl">
                  <img src={l.product.images[0].replace('w=1400', 'w=300')} alt={l.product.name} className="aspect-square w-full object-cover transition hover:scale-105" />
                </Link>
                <div className="min-w-0">
                  <Link to={`/product/${l.id}`} className="font-serif text-lg leading-snug hover:text-walnut">{l.product.name}</Link>
                  {l.colour && <p className="mt-0.5 text-sm text-stone">Colour: {l.colour}</p>}
                  <p className="mt-0.5 text-sm text-stone">{formatNaira(l.product.price)} each</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
                    <button onClick={() => removeFromCart(l.key)} className="flex items-center gap-1.5 text-stone hover:text-red-700">
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                    <button onClick={() => moveToWishlist(l)} className="flex items-center gap-1.5 text-stone hover:text-walnut">
                      <Heart className="h-3.5 w-3.5" /> Move to wishlist
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between md:hidden">
                    <QuantitySelector size="sm" value={l.qty} onChange={(q) => updateQty(l.key, q)} />
                    <p className="font-semibold">{formatNaira(l.lineTotal)}</p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <QuantitySelector size="sm" value={l.qty} onChange={(q) => updateQty(l.key, q)} />
                </div>
                <p className="hidden text-right font-semibold md:block">{formatNaira(l.lineTotal)}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link to="/shop" className="text-sm font-semibold underline underline-offset-4">← Continue shopping</Link>
            <button onClick={clearCart} className="text-sm text-stone hover:text-red-700">Clear cart</button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6 sm:p-7">
            <h2 className="text-2xl">Order summary</h2>

            <div className="mt-6">
              <label htmlFor="delivery-state" className="field-label">Estimate delivery to</label>
              <select id="delivery-state" value={deliveryState} onChange={(e) => setDeliveryState(e.target.value)} className="field cursor-pointer">
                {NIGERIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <p className="mt-2 text-xs text-stone">
                {zone.label.split(' (')[0]} zone · estimated {zone.eta}
              </p>
            </div>

            <div className="mt-6 border-t border-line pt-6">
              <Totals subtotal={subtotal} delivery={delivery} total={total} />
            </div>

            <button onClick={() => navigate('/checkout')} className="btn-primary mt-6 w-full">
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-stone">
              <Lock className="h-3 w-3" /> Secure demo checkout
            </p>
          </div>

          <details className="card mt-4 p-5 text-sm">
            <summary className="cursor-pointer font-semibold">Delivery rates</summary>
            <ul className="mt-3 space-y-2 text-stone">
              {DELIVERY_ZONES.map((z) => (
                <li key={z.label} className="flex justify-between gap-4">
                  <span>{z.label}</span>
                  <span className="shrink-0 font-semibold text-charcoal">{formatNaira(z.fee)}</span>
                </li>
              ))}
              <li className="text-xs">Free on orders over ₦1,500,000.</li>
            </ul>
          </details>
        </aside>
      </div>
    </>
  )
}
