import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Copy, Package, MapPin, CreditCard, PackageX } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import { StatusBadge, StatusTimeline } from '../components/OrderStatus.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { getProduct } from '../data/products.js'
import { formatDate, formatNaira } from '../utils/format.js'
import { zoneForState } from '../utils/pricing.js'

export default function OrderConfirmation() {
  const { ref } = useParams()
  const { getOrder } = useStore()
  const toast = useToast()
  const order = getOrder(ref)

  if (!order) {
    return (
      <EmptyState icon={PackageX} title="Order not found" text={`We couldn't find an order with reference ${ref}. Check your order history in your account.`} actionLabel="View My Orders" actionTo="/account/orders" />
    )
  }

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(order.ref)
      toast('Order reference copied to clipboard.')
    } catch {
      toast('Could not copy automatically — please copy it manually.', 'error')
    }
  }

  const c = order.customer

  return (
    <div className="container-x max-w-4xl py-12 sm:py-20">
      <div className="animate-fade-up text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-olive/15">
          <CheckCircle2 className="h-10 w-10 text-olive" strokeWidth={1.4} />
        </div>
        <p className="eyebrow mt-6">Order confirmed</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">Thank you, {c.fullName.split(' ')[0]}.</h1>
        <p className="mx-auto mt-4 max-w-lg text-stone">
          Your order has been received. A confirmation has been sent to <strong className="text-charcoal">{c.email}</strong> (demo — no email is actually sent).
        </p>
        <button onClick={copyRef} className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3 text-sm">
          <span className="text-stone">Order reference</span>
          <strong className="font-mono tracking-wider">{order.ref}</strong>
          <Copy className="h-4 w-4 text-stone" />
        </button>
      </div>

      <div className="card mt-12 p-6 sm:p-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-stone">Placed on {formatDate(order.date)}</p>
            <p className="mt-1 text-sm">Estimated delivery: <strong>{zoneForState(c.state).eta}</strong></p>
          </div>
          <StatusBadge status={order.status} />
        </div>
        <StatusTimeline status={order.status} />
      </div>

      {order.payment === 'Bank Transfer' && (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm">
          <p className="font-semibold text-amber-900">Complete your bank transfer (demo details)</p>
          <dl className="mt-3 grid gap-2 text-amber-900/90 sm:grid-cols-3">
            <div><dt className="text-xs uppercase tracking-wider opacity-70">Bank</dt><dd className="font-semibold">Demo Bank Plc</dd></div>
            <div><dt className="text-xs uppercase tracking-wider opacity-70">Account name</dt><dd className="font-semibold">HOMORA Living (Demo)</dd></div>
            <div><dt className="text-xs uppercase tracking-wider opacity-70">Account number</dt><dd className="font-semibold">0000000000</dd></div>
          </dl>
          <p className="mt-3 text-amber-900/80">Amount: <strong>{formatNaira(order.total)}</strong> · Narration: <strong>{order.ref}</strong></p>
        </div>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-xl"><Package className="h-5 w-5 text-olive" strokeWidth={1.5} /> Items purchased</h2>
          <ul className="mt-5 divide-y divide-line">
            {order.items.map((item) => {
              const p = getProduct(item.id)
              return (
                <li key={`${item.id}-${item.colour}`} className="flex items-center gap-4 py-4">
                  {p && <img src={p.images[0].replace('w=1400', 'w=200')} alt={item.name} className="h-16 w-16 shrink-0 rounded-lg object-cover" />}
                  <div className="min-w-0 flex-1">
                    <p className="font-serif">{item.name}</p>
                    <p className="text-xs text-stone">{item.colour ? `${item.colour} · ` : ''}Qty {item.qty} × {formatNaira(item.price)}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold">{formatNaira(item.price * item.qty)}</p>
                </li>
              )
            })}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd>{formatNaira(order.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone">Delivery</dt><dd>{order.delivery ? formatNaira(order.delivery) : 'Free'}</dd></div>
            <div className="flex items-baseline justify-between border-t border-line pt-3"><dt className="font-semibold">Total paid</dt><dd className="font-serif text-2xl">{formatNaira(order.total)}</dd></div>
          </dl>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-xl"><MapPin className="h-5 w-5 text-olive" strokeWidth={1.5} /> Delivery</h2>
            <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-stone">
              <p className="font-semibold text-charcoal">{c.fullName}</p>
              <p>{c.address}</p>
              <p>{c.city}, {c.state}</p>
              <p>{c.phone}</p>
              {c.notes && <p className="mt-2 italic">“{c.notes}”</p>}
            </address>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-xl"><CreditCard className="h-5 w-5 text-olive" strokeWidth={1.5} /> Payment</h2>
            <p className="mt-4 text-sm text-stone">{order.payment}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/account/orders" className="btn-outline">View My Orders</Link>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    </div>
  )
}
