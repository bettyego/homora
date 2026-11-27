import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <p className="font-serif text-8xl text-sand">404</p>
      <h1 className="mt-4 text-4xl">This room is empty.</h1>
      <p className="mt-3 max-w-md text-stone">The page you are looking for may have moved or no longer exists. Let’s get you back somewhere beautiful.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/shop" className="btn-outline">Browse the Shop</Link>
      </div>
    </div>
  )
}
