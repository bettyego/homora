import { Link } from 'react-router-dom'
import { Package, Heart, MapPin, ShoppingBag, ArrowRight, Mail, Phone, CalendarDays } from 'lucide-react'
import OrderCard from './OrderCard.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { formatDate, formatNaira } from '../../utils/format.js'

export default function Overview() {
  const { customer, orders, wishlist, addresses, cartCount } = useStore()
  const active = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled')
  const spent = orders.reduce((s, o) => s + o.total, 0)
  const defaultAddress = addresses.find((a) => a.isDefault)

  const stats = [
    { label: 'Total orders', value: orders.length, icon: Package, to: '/account/history' },
    { label: 'Active orders', value: active.length, icon: ShoppingBag, to: '/account/orders' },
    { label: 'Wishlist items', value: wishlist.length, icon: Heart, to: '/account/wishlist' },
    { label: 'Saved addresses', value: addresses.length, icon: MapPin, to: '/account/addresses' },
  ]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, to }) => (
          <Link key={label} to={to} className="card p-5 transition hover:border-sand">
            <Icon className="h-5 w-5 text-olive" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-3xl">{value}</p>
            <p className="text-xs text-stone">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Profile</h2>
            <Link to="/account/settings" className="text-xs font-semibold underline underline-offset-4">Edit</Link>
          </div>
          <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="field-label">Name</dt>
              <dd>{customer.firstName} {customer.lastName}</dd>
            </div>
            <div>
              <dt className="field-label">Member since</dt>
              <dd className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-stone" /> {formatDate(customer.memberSince)}</dd>
            </div>
            <div>
              <dt className="field-label">Email</dt>
              <dd className="flex items-center gap-2 break-all"><Mail className="h-4 w-4 shrink-0 text-stone" /> {customer.email}</dd>
            </div>
            <div>
              <dt className="field-label">Phone</dt>
              <dd className="flex items-center gap-2"><Phone className="h-4 w-4 text-stone" /> {customer.phone}</dd>
            </div>
          </dl>
          {defaultAddress && (
            <div className="mt-6 rounded-xl bg-sand-light/60 p-4 text-sm">
              <p className="field-label">Default delivery address</p>
              <p>{defaultAddress.address}, {defaultAddress.city}, {defaultAddress.state}</p>
            </div>
          )}
        </section>

        <section className="flex flex-col justify-between rounded-2xl bg-walnut p-6 text-ivory">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sand">HOMORA Circle</p>
            <p className="mt-3 font-serif text-3xl">{formatNaira(spent)}</p>
            <p className="text-sm text-ivory/70">total spent with HOMORA</p>
          </div>
          <div className="mt-6">
            <p className="text-sm text-ivory/80">
              {cartCount > 0 ? `You have ${cartCount} item${cartCount > 1 ? 's' : ''} waiting in your cart.` : 'Your cart is empty — discover something new.'}
            </p>
            <Link to={cartCount > 0 ? '/cart' : '/shop'} className="btn-light mt-4 px-5 py-3">
              {cartCount > 0 ? 'Go to cart' : 'Start shopping'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl">Recent orders</h2>
          <Link to="/account/history" className="text-xs font-semibold underline underline-offset-4">View all</Link>
        </div>
        {orders.length ? (
          <div className="grid gap-4">
            {orders.slice(0, 2).map((o) => (
              <OrderCard key={o.ref} order={o} />
            ))}
          </div>
        ) : (
          <p className="card p-6 text-sm text-stone">No orders yet.</p>
        )}
      </section>
    </div>
  )
}
