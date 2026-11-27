const STYLES = {
  'In Stock': 'text-olive',
  'Low Stock': 'text-amber-700',
  'Out of Stock': 'text-red-700',
}

export default function StockBadge({ stock, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${STYLES[stock]} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {stock === 'Low Stock' ? 'Low Stock' : stock}
    </span>
  )
}
