import { formatNaira } from '../utils/format.js'
import { FREE_DELIVERY_THRESHOLD } from '../utils/pricing.js'

// Line-item breakdown shared by the cart and checkout pages.
export function Totals({ subtotal, delivery, total }) {
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal
  return (
    <div className="space-y-3 text-sm">
      <div className="flex justify-between">
        <span className="text-stone">Subtotal</span>
        <span className="font-semibold">{formatNaira(subtotal)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-stone">Delivery</span>
        <span className="font-semibold">{delivery === 0 ? <span className="text-olive">Free</span> : formatNaira(delivery)}</span>
      </div>
      {remaining > 0 && (
        <div className="rounded-xl bg-sand-light/70 p-3">
          <p className="text-xs text-stone">
            Add <strong className="text-charcoal">{formatNaira(remaining)}</strong> more for complimentary delivery.
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ivory">
            <div className="h-full rounded-full bg-olive transition-all" style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }} />
          </div>
        </div>
      )}
      <div className="flex items-baseline justify-between border-t border-line pt-4">
        <span className="font-semibold">Total</span>
        <span className="font-serif text-2xl">{formatNaira(total)}</span>
      </div>
      <p className="text-xs text-stone">All prices include VAT.</p>
    </div>
  )
}

export function MiniLineItems({ items }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((l) => (
        <li key={l.key} className="flex gap-4 py-4 first:pt-0">
          <div className="relative shrink-0">
            <img src={l.product.images[0].replace('w=1400', 'w=200')} alt={l.product.name} className="h-16 w-16 rounded-lg object-cover" />
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-charcoal px-1 text-[10px] font-bold text-ivory">{l.qty}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif">{l.product.name}</p>
            {l.colour && <p className="text-xs text-stone">{l.colour}</p>}
          </div>
          <p className="shrink-0 text-sm font-semibold">{formatNaira(l.lineTotal)}</p>
        </li>
      ))}
    </ul>
  )
}
