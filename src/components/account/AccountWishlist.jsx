import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductCard from '../ProductCard.jsx'
import { useStore } from '../../context/StoreContext.jsx'

export default function AccountWishlist() {
  const { wishlistProducts } = useStore()

  return (
    <div>
      <h2 className="text-3xl">Wishlist</h2>
      <p className="mt-1 text-sm text-stone">{wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'piece' : 'pieces'}.</p>
      {wishlistProducts.length ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3">
          {wishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="card mt-6 flex flex-col items-center p-10 text-center">
          <Heart className="h-10 w-10 text-walnut" strokeWidth={1.3} />
          <p className="mt-4 font-serif text-2xl">Your wishlist is empty</p>
          <p className="mt-2 max-w-sm text-sm text-stone">Tap the heart on any product to save it here for later.</p>
          <Link to="/shop" className="btn-primary mt-6">Discover products</Link>
        </div>
      )}
    </div>
  )
}
