import { Check } from 'lucide-react'

export const STATUS_STEPS = ['Order Placed', 'Processing', 'Shipped', 'Delivered']

const STEP_INDEX = {
  'Awaiting Payment': 0,
  Processing: 1,
  Shipped: 2,
  'Out for Delivery': 2,
  Delivered: 3,
}

const BADGE = {
  'Awaiting Payment': 'bg-amber-100 text-amber-800',
  Processing: 'bg-sand-light text-walnut',
  Shipped: 'bg-blue-50 text-blue-800',
  Delivered: 'bg-olive/15 text-olive',
  Cancelled: 'bg-red-50 text-red-700',
}

export function StatusBadge({ status }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${BADGE[status] || BADGE.Processing}`}>{status}</span>
}

export function StatusTimeline({ status }) {
  const current = STEP_INDEX[status] ?? 0
  return (
    <ol className="grid grid-cols-4 gap-2">
      {STATUS_STEPS.map((step, i) => {
        const done = i <= current
        return (
          <li key={step} className="relative flex flex-col items-center text-center">
            {i > 0 && <span className={`absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2 ${i <= current ? 'bg-walnut' : 'bg-line'}`} />}
            <span className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${done ? 'bg-walnut text-ivory' : 'border border-line bg-white text-stone'}`}>
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={`mt-2 text-[11px] leading-tight sm:text-xs ${done ? 'font-semibold text-charcoal' : 'text-stone'}`}>{step}</span>
          </li>
        )
      })}
    </ol>
  )
}
