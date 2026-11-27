import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'
import { StatusBadge, StatusTimeline } from '../OrderStatus.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { formatDate, formatNaira } from '../../utils/format.js'

export default function Orders() {
  const { orders } = useStore()
  const active = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled')

  return (
    <div>
      <h2 className="text-3xl">My Orders</h2>
      <p className="mt-1 text-sm text-stone">Track the status of your current orders.</p>

      {active.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center p-10 text-center">
          <Package className="h-10 w-10 text-walnut" strokeWidth={1.3} />
          <p className="mt-4 font-serif text-2xl">No active orders</p>
          <p className="mt-2 max-w-sm text-sm text-stone">All your orders have been delivered. You can find them in your order history.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/account/history" className="btn-outline px-5 py-3">Order History</Link>
            <Link to="/shop" className="btn-primary px-5 py-3">Shop Now</Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {active.map((o) => (
            <article key={o.ref} className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-semibold tracking-wider">{o.ref}</p>
                  <p className="mt-1 text-xs text-stone">Placed {formatDate(o.date)} · {formatNaira(o.total)}</p>
                </div>
                <StatusBadge status={o.status} />
              </div>
              <div className="mt-6">
                <StatusTimeline status={o.status} />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm">
                <p className="text-stone">
                  {o.items.map((i) => i.name).join(', ')}
                </p>
                <Link to={`/account/orders/${o.ref}`} className="shrink-0 font-semibold underline underline-offset-4">Order details</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
