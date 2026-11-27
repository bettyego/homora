import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { StatusBadge, StatusTimeline } from '../OrderStatus.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { getProduct } from '../../data/products.js'
import { formatDate, formatNaira } from '../../utils/format.js'

export default function OrderDetail() {
  const { ref } = useParams()
  const { getOrder, addToCart } = useStore()
  const order = getOrder(ref)

  if (!order) {
    return (
      <div className="card p-10 text-center">
        <p className="font-serif text-2xl">Order not found</p>
        <Link to="/account/history" className="btn-primary mt-6">Back to order history</Link>
      </div>
    )
  }

  const reorder = () => {
    order.items.forEach((i) => {
      const p = getProduct(i.id)
      if (p) addToCart(p, i.qty, i.colour)
    })
  }

  const c = order.customer

  return (
    <div>
      <Link to="/account/history" className="inline-flex items-center gap-2 text-sm text-stone hover:text-charcoal">
        <ArrowLeft className="h-4 w-4" /> All orders
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-mono text-2xl tracking-wider">{order.ref}</h2>
          <p className="mt-1 text-sm text-stone">Placed on {formatDate(order.date)} · {order.payment}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="card mt-6 p-6">
        <p className="field-label mb-5">Order status</p>
        <StatusTimeline status={order.status} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="card p-6">
          <p className="field-label">Items</p>
          <ul className="divide-y divide-line">
            {order.items.map((i) => {
              const p = getProduct(i.id)
              return (
                <li key={`${i.id}-${i.colour}`} className="flex items-center gap-4 py-4">
                  {p && <img src={p.images[0].replace('w=1400', 'w=160')} alt={i.name} className="h-14 w-14 shrink-0 rounded-lg object-cover" />}
                  <div className="min-w-0 flex-1">
                    {p ? <Link to={`/product/${i.id}`} className="font-serif hover:text-walnut">{i.name}</Link> : <p className="font-serif">{i.name}</p>}
                    <p className="text-xs text-stone">{i.colour ? `${i.colour} · ` : ''}Qty {i.qty}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatNaira(i.price * i.qty)}</p>
                </li>
              )
            })}
          </ul>
          <dl className="space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd>{formatNaira(order.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone">Delivery</dt><dd>{order.delivery ? formatNaira(order.delivery) : 'Free'}</dd></div>
            <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{formatNaira(order.total)}</dd></div>
          </dl>
        </div>
        <div className="space-y-6">
          <div className="card p-6 text-sm">
            <p className="field-label">Delivery address</p>
            <p className="font-semibold">{c.fullName}</p>
            <p className="text-stone">{c.address}</p>
            <p className="text-stone">{c.city}, {c.state}</p>
            <p className="text-stone">{c.phone}</p>
          </div>
          <button onClick={reorder} className="btn-primary w-full">
            <ShoppingBag className="h-4 w-4" /> Buy these again
          </button>
        </div>
      </div>
    </div>
  )
}
