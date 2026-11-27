import { useState } from 'react'
import { Link } from 'react-router-dom'
import OrderCard from './OrderCard.jsx'
import { useStore } from '../../context/StoreContext.jsx'

const FILTERS = ['All', 'Awaiting Payment', 'Processing', 'Shipped', 'Delivered']

export default function OrderHistory() {
  const { orders } = useStore()
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div>
      <h2 className="text-3xl">Order History</h2>
      <p className="mt-1 text-sm text-stone">Every order you have placed with HOMORA.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${filter === f ? 'bg-charcoal text-ivory' : 'bg-white ring-1 ring-line hover:ring-sand'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4">
        {list.length ? (
          list.map((o) => <OrderCard key={o.ref} order={o} />)
        ) : (
          <div className="card p-10 text-center">
            <p className="font-serif text-2xl">No {filter === 'All' ? '' : filter.toLowerCase()} orders</p>
            <Link to="/shop" className="btn-primary mt-6">Start shopping</Link>
          </div>
        )}
      </div>
    </div>
  )
}
