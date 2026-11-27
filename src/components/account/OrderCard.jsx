import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { StatusBadge } from '../OrderStatus.jsx'
import { getProduct } from '../../data/products.js'
import { formatDate, formatNaira } from '../../utils/format.js'

export default function OrderCard({ order }) {
  const count = order.items.reduce((s, i) => s + i.qty, 0)
  return (
    <Link to={`/account/orders/${order.ref}`} className="card group block p-5 transition hover:border-sand sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-semibold tracking-wider">{order.ref}</p>
          <p className="mt-1 text-xs text-stone">
            {formatDate(order.date)} · {count} {count === 1 ? 'item' : 'items'} · {order.payment}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex -space-x-3">
          {order.items.slice(0, 4).map((i) => {
            const p = getProduct(i.id)
            return p ? (
              <img key={`${i.id}-${i.colour}`} src={p.images[0].replace('w=1400', 'w=120')} alt={i.name} className="h-12 w-12 rounded-full border-2 border-white object-cover" />
            ) : null
          })}
        </div>
        <div className="flex items-center gap-2">
          <p className="font-semibold">{formatNaira(order.total)}</p>
          <ChevronRight className="h-4 w-4 text-stone transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
