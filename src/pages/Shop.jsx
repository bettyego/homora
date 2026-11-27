import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, PackageSearch } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'
import { categories, getCategory } from '../data/categories.js'
import { collections } from '../data/collections.js'
import { matchesQuery } from '../components/layout/SearchOverlay.jsx'
import { formatNaira } from '../utils/format.js'

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'popular', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'new', label: 'New arrivals' },
]

const PRICE_RANGES = [
  { label: 'Under ₦100,000', min: '', max: '100000' },
  { label: '₦100,000 – ₦300,000', min: '100000', max: '300000' },
  { label: '₦300,000 – ₦700,000', min: '300000', max: '700000' },
  { label: '₦700,000 – ₦1,200,000', min: '700000', max: '1200000' },
  { label: 'Over ₦1,200,000', min: '1200000', max: '' },
]

function FilterPanel({ params, setParam, setParams }) {
  const category = params.get('category') || ''
  const min = params.get('min') || ''
  const max = params.get('max') || ''
  const inStock = params.get('stock') === 'in'
  const [minInput, setMinInput] = useState(min)
  const [maxInput, setMaxInput] = useState(max)
  const [priceError, setPriceError] = useState('')

  useEffect(() => {
    setMinInput(min)
    setMaxInput(max)
  }, [min, max])

  const applyCustom = (e) => {
    e.preventDefault()
    if (minInput && maxInput && Number(minInput) > Number(maxInput)) {
      setPriceError('Minimum price cannot be higher than maximum.')
      return
    }
    setPriceError('')
    const next = new URLSearchParams(params)
    minInput ? next.set('min', minInput) : next.delete('min')
    maxInput ? next.set('max', maxInput) : next.delete('max')
    setParams(next)
  }

  const pickRange = (r) => {
    const next = new URLSearchParams(params)
    const active = min === r.min && max === r.max
    if (active) {
      next.delete('min')
      next.delete('max')
    } else {
      r.min ? next.set('min', r.min) : next.delete('min')
      r.max ? next.set('max', r.max) : next.delete('max')
    }
    setPriceError('')
    setParams(next)
  }

  return (
    <div className="space-y-9">
      <div>
        <p className="eyebrow mb-4">Category</p>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setParam('category', '')}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${!category ? 'bg-walnut text-ivory' : 'hover:bg-sand-light'}`}
            >
              All products <span className="text-xs opacity-70">{products.length}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button
                onClick={() => setParam('category', c.slug)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${category === c.slug ? 'bg-walnut text-ivory' : 'hover:bg-sand-light'}`}
              >
                {c.name}
                <span className="text-xs opacity-70">{products.filter((p) => p.category === c.slug).length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="eyebrow mb-4">Price</p>
        <div className="space-y-2">
          {PRICE_RANGES.map((r) => {
            const active = min === r.min && max === r.max
            return (
              <label key={r.label} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" checked={active} onChange={() => pickRange(r)} className="h-4 w-4 accent-walnut" />
                {r.label}
              </label>
            )
          })}
        </div>
        <form onSubmit={applyCustom} className="mt-4">
          <div className="flex items-center gap-2">
            <input
              type="number"
              inputMode="numeric"
              min="0"
              value={minInput}
              onChange={(e) => setMinInput(e.target.value)}
              placeholder="Min ₦"
              aria-label="Minimum price"
              className="field px-3 py-2"
            />
            <span className="text-stone">–</span>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              value={maxInput}
              onChange={(e) => setMaxInput(e.target.value)}
              placeholder="Max ₦"
              aria-label="Maximum price"
              className="field px-3 py-2"
            />
          </div>
          {priceError && <p className="mt-2 text-xs text-red-700">{priceError}</p>}
          <button type="submit" className="mt-3 w-full rounded-full border border-charcoal/20 py-2 text-xs font-semibold uppercase tracking-wider hover:border-charcoal">
            Apply price
          </button>
        </form>
      </div>

      <div>
        <p className="eyebrow mb-4">Availability</p>
        <label className="flex cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" checked={inStock} onChange={() => setParam('stock', inStock ? '' : 'in')} className="h-4 w-4 accent-walnut" />
          Hide out-of-stock items
        </label>
      </div>
    </div>
  )
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [drawer, setDrawer] = useState(false)
  const q = params.get('q') || ''
  const category = params.get('category') || ''
  const sort = params.get('sort') || 'featured'
  const min = Number(params.get('min')) || 0
  const max = Number(params.get('max')) || Infinity
  const inStock = params.get('stock') === 'in'
  const collection = collections.find((c) => c.slug === params.get('collection'))
  const [searchInput, setSearchInput] = useState(q)

  useEffect(() => setSearchInput(q), [q])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next)
  }

  // Debounced live search synced to the URL.
  useEffect(() => {
    if (searchInput.trim() === q) return
    const t = setTimeout(() => {
      const next = new URLSearchParams(params)
      searchInput.trim() ? next.set('q', searchInput.trim()) : next.delete('q')
      setParams(next, { replace: true })
    }, 300)
    return () => clearTimeout(t)
  }, [searchInput, q, params, setParams])

  const results = useMemo(() => {
    const list = products.filter(
      (p) =>
        matchesQuery(p, q) &&
        (!category || p.category === category) &&
        (!collection || collection.productIds.includes(p.id)) &&
        p.price >= min &&
        p.price <= max &&
        (!inStock || p.stock !== 'Out of Stock'),
    )
    const sorters = {
      featured: (a, b) => Number(b.bestseller) - Number(a.bestseller) || b.rating - a.rating,
      popular: (a, b) => b.popularity - a.popularity,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      new: (a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity,
    }
    return [...list].sort(sorters[sort] || sorters.featured)
  }, [q, category, collection, min, max, inStock, sort])

  const activeChips = [
    q && { key: 'q', label: `“${q}”` },
    collection && { key: 'collection', label: collection.name },
    category && { key: 'category', label: getCategory(category)?.name },
    (params.get('min') || params.get('max')) && {
      key: 'price',
      label: `${params.get('min') ? formatNaira(min) : '₦0'} – ${params.get('max') ? formatNaira(max) : 'any'}`,
    },
    inStock && { key: 'stock', label: 'In stock only' },
  ].filter(Boolean)

  const removeChip = (key) => {
    const next = new URLSearchParams(params)
    if (key === 'price') {
      next.delete('min')
      next.delete('max')
    } else next.delete(key)
    setParams(next)
  }

  const clearAll = () => setParams(sort !== 'featured' ? { sort } : {})

  const current = getCategory(category)

  return (
    <>
      <PageHeader
        eyebrow="The HOMORA catalogue"
        title={collection ? collection.name : current ? current.name : 'Shop all furniture & décor'}
        description={current ? current.blurb + ' — designed for comfort and made to last.' : 'Thoughtfully designed pieces for every room. Filter by category, price and availability to find your perfect fit.'}
        crumbs={current ? [{ label: 'Shop', to: '/shop' }, { label: current.name }] : [{ label: 'Shop' }]}
      />

      <div className="container-x py-10 sm:py-14">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="field rounded-full pl-11"
            />
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setDrawer(true)} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold lg:hidden">
              <SlidersHorizontal className="h-4 w-4" /> Filters
              {activeChips.length > 0 && <span className="rounded-full bg-walnut px-2 text-xs text-ivory">{activeChips.length}</span>}
            </button>
            <label className="sr-only" htmlFor="sort">Sort products</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setParam('sort', e.target.value === 'featured' ? '' : e.target.value)}
              className="field flex-1 cursor-pointer rounded-full py-3 pr-10 font-semibold sm:w-56 sm:flex-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  Sort: {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <FilterPanel params={params} setParam={setParam} setParams={setParams} />
            </div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <p className="mr-2 text-sm text-stone">
                Showing <strong className="text-charcoal">{results.length}</strong> {results.length === 1 ? 'product' : 'products'}
              </p>
              {activeChips.map((c) => (
                <button
                  key={c.key}
                  onClick={() => removeChip(c.key)}
                  className="flex items-center gap-1.5 rounded-full bg-sand-light px-3 py-1.5 text-xs font-medium transition hover:bg-sand"
                  aria-label={`Remove filter ${c.label}`}
                >
                  {c.label} <X className="h-3 w-3" />
                </button>
              ))}
              {activeChips.length > 1 && (
                <button onClick={clearAll} className="text-xs font-semibold underline underline-offset-4">
                  Clear all
                </button>
              )}
            </div>

            {results.length ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-line py-20 text-center">
                <PackageSearch className="h-10 w-10 text-walnut" strokeWidth={1.3} />
                <h2 className="mt-4 text-2xl">No pieces match your filters</h2>
                <p className="mt-2 max-w-sm text-sm text-stone">Try a different search term, widen your price range or browse another category.</p>
                <button onClick={clearAll} className="btn-primary mt-6">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 animate-fade-in bg-charcoal/40" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm animate-slide-in flex-col bg-ivory">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="font-serif text-2xl">Filters</p>
              <button onClick={() => setDrawer(false)} aria-label="Close filters" className="rounded-full p-2 hover:bg-sand-light">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">
              <FilterPanel params={params} setParam={setParam} setParams={setParams} />
            </div>
            <div className="flex gap-3 border-t border-line p-5">
              <button onClick={clearAll} className="btn-outline flex-1 px-4">Clear</button>
              <button onClick={() => setDrawer(false)} className="btn-primary flex-1 px-4">Show {results.length}</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
