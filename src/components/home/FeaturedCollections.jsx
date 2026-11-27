import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from '../SmartImage.jsx'
import { collections } from '../../data/collections.js'

export default function FeaturedCollections() {
  const [lead, ...rest] = collections

  return (
    <section className="bg-sand-light/60 py-20 sm:py-28">
      <div className="container-x">
        {/* Lead editorial feature */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SmartImage src={lead.image} alt={`${lead.name} collection`} className="aspect-[4/3] rounded-2xl lg:aspect-[5/4]" />
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Featured collection</p>
            <h2 className="text-4xl leading-[1.05] sm:text-5xl">{lead.name}</h2>
            <p className="mt-2 font-serif text-xl italic text-walnut">{lead.tagline}</p>
            <p className="mt-6 max-w-md leading-relaxed text-stone">{lead.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/collections#${lead.slug}`} className="btn-primary">
                Discover the collection <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-6 text-xs uppercase tracking-wider text-stone">{lead.productIds.length} curated pieces</p>
          </div>
        </div>

        {/* Supporting collections */}
        <div className="mt-20 grid gap-6 sm:mt-24 md:grid-cols-3">
          {rest.map((c, i) => (
            <Link
              key={c.slug}
              to={`/collections#${c.slug}`}
              className={`group block ${i === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="overflow-hidden rounded-2xl">
                <SmartImage
                  src={c.image}
                  alt={`${c.name} collection`}
                  className="aspect-[4/5]"
                  imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <p className="eyebrow mt-5">{c.tagline}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <h3 className="font-serif text-2xl">{c.name}</h3>
                <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
