import { Link } from 'react-router-dom'

export default function EmptyState({ icon: Icon, title, text, actionLabel = 'Continue Shopping', actionTo = '/shop', children }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center sm:py-24">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sand-light">
        <Icon className="h-8 w-8 text-walnut" strokeWidth={1.4} />
      </div>
      <h2 className="mt-6 text-3xl">{title}</h2>
      <p className="mt-3 leading-relaxed text-stone">{text}</p>
      {children}
      {actionTo && (
        <Link to={actionTo} className="btn-primary mt-8">
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
