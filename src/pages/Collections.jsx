import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SmartImage from '../components/SmartImage.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { collections } from '../data/collections.js'
import { getProduct } from '../data/products.js'
import { formatNaira } from '../utils/format.js'

export default function Collections() {
  return (
    <>
      <PageHeader
        eyebrow="Curated by our stylists"
        title="Collections"
        description="Complete looks for every room — pieces chosen to sit beautifully together, so furnishing your home feels effortless."
        crumbs={[{ label: 'Collections' }]}
      />

      <nav aria-label="Collections" className="sticky top-[104px] z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <ul className="container-x flex gap-6 overflow-x-auto py-4 text-sm font-semibold">
          {collections.map((c) => (
            <li key={c.slug} className="shrink-0">
              <a href={`#${c.slug}`} className="link-underline text-stone hover:text-charcoal">{c.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      {collections.map((c, i) => {
        const items = c.productIds.map(getProduct).filter(Boolean)
        const total = items.reduce((s, p) => s + p.price, 0)
        return (
          <section key={c.slug} id={c.slug} className={`scroll-mt-44 py-16 sm:py-24 ${i % 2 ? 'bg-sand-light/50' : ''}`}>
            <div className="container-x">
              <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <SmartImage src={c.image} alt={`${c.name} collection room setting`} className="aspect-[4/3] rounded-2xl" />
                <div>
                  <p className="eyebrow">{String(i + 1).padStart(2, '0')} · {c.tagline}</p>
                  <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">{c.name}</h2>
                  <p className="mt-5 max-w-lg leading-relaxed text-stone">{c.description}</p>
                  <p className="mt-6 text-sm">
                    {items.length} pieces · complete the look for <strong>{formatNaira(total)}</strong>
                  </p>
                  <Link to={`/shop?collection=${c.slug}`} className="btn-primary mt-8">
                    Shop the collection <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
                {items.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
