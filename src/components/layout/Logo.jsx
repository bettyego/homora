import { Link } from 'react-router-dom'

export default function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" aria-label="HOMORA home" className={`inline-flex items-baseline gap-0.5 ${className}`}>
      <span className={`font-serif text-[1.6rem] font-medium leading-none tracking-[0.18em] transition-colors ${light ? 'text-ivory' : 'text-walnut'}`}>
        HOMORA
      </span>
      <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-sand' : 'bg-olive'}`} />
    </Link>
  )
}
