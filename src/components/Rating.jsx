import { Star } from 'lucide-react'

export default function Rating({ value, reviews, size = 'sm' }) {
  const icon = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${value} out of 5`}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`${icon} ${i <= Math.round(value) ? 'fill-walnut text-walnut' : 'fill-sand/50 text-sand'}`}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <span className="text-xs text-stone">
        {value.toFixed(1)}
        {reviews != null && <span> ({reviews})</span>}
      </span>
    </div>
  )
}
