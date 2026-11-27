import { Heart, ShoppingBag } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useStore } from '../context/StoreContext.jsx'

export default function Wishlist() {
  const { wishlistProducts, addToCart } = useStore()

  if (!wishlistProducts.length) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        text="Save the pieces you love by tapping the heart icon. They'll be waiting here whenever you're ready."
        actionLabel="Explore the Shop"
      />
    )
  }

  const available = wishlistProducts.filter((p) => p.stock !== 'Out of Stock')

  return (
    <>
      <PageHeader title="Your Wishlist" description={`${wishlistProducts.length} saved ${wishlistProducts.length === 1 ? 'piece' : 'pieces'} — curated by you.`} crumbs={[{ label: 'Wishlist' }]} />
      <div className="container-x py-10 sm:py-14">
        {available.length > 1 && (
          <div className="mb-8 flex justify-end">
            <button onClick={() => available.forEach((p) => addToCart(p))} className="btn-outline px-5 py-3">
              <ShoppingBag className="h-4 w-4" /> Add all available to cart
            </button>
          </div>
        )}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {wishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  )
}
