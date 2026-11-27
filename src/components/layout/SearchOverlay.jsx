import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, X, ArrowRight } from 'lucide-react'
import { products } from '../../data/products.js'
import { categories, getCategory } from '../../data/categories.js'
import { formatNaira } from '../../utils/format.js'

export const matchesQuery = (product, q) => {
  const term = q.trim().toLowerCase()
  if (!term) return true
  const hay = `${product.name} ${product.short} ${getCategory(product.category)?.name} ${product.materials}`.toLowerCase()
  return term.split(/\s+/).every((word) => hay.includes(word))
}

const POPULAR = ['Sofa', 'Bouclé', 'Oak', 'Lamp', 'Office chair', 'Outdoor']

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    setQ('')
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const results = useMemo(() => (q.trim() ? products.filter((p) => matchesQuery(p, q)).slice(0, 6) : []), [q])

  if (!open) return null

  const submit = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] animate-fade-in" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[90vh] overflow-y-auto bg-ivory shadow-2xl">
        <div className="container-x py-6 sm:py-10">
          <form onSubmit={submit} className="flex items-center gap-3 border-b border-charcoal/20 pb-4">
            <Search className="h-5 w-5 shrink-0 text-stone" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search sofas, beds, lighting…"
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent font-serif text-2xl text-charcoal outline-none placeholder:text-stone/50 sm:text-3xl"
            />
            <button type="button" onClick={onClose} aria-label="Close search" className="rounded-full p-2 hover:bg-sand-light">
              <X className="h-5 w-5" />
            </button>
          </form>

          {!q.trim() && (
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-3">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR.map((term) => (
                    <button key={term} onClick={() => setQ(term)} className="rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-walnut">
                      {term}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">Browse categories</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {categories.map((c) => (
                    <Link key={c.slug} to={`/shop?category=${c.slug}`} onClick={onClose} className="link-underline text-charcoal">
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {q.trim() && (
            <div className="mt-6">
              {results.length === 0 ? (
                <p className="py-6 text-stone">No products match “{q}”. Try “sofa”, “oak” or “lamp”.</p>
              ) : (
                <>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((p) => (
                      <li key={p.id}>
                        <Link to={`/product/${p.id}`} onClick={onClose} className="flex items-center gap-4 rounded-xl p-2 transition hover:bg-white">
                          <img src={p.images[0].replace('w=1400', 'w=200')} alt="" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                          <div className="min-w-0">
                            <p className="truncate font-serif text-base">{p.name}</p>
                            <p className="text-sm text-stone">{formatNaira(p.price)}</p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button onClick={submit} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    <span className="link-underline">See all results for “{q}”</span> <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
