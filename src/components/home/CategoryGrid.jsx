import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../SectionHeading.jsx'
import SmartImage from '../SmartImage.jsx'
import { categories } from '../../data/categories.js'
import { products } from '../../data/products.js'

export default function CategoryGrid() {
  return (
    <section id="categories" className="scroll-mt-28 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Shop by category"
          title="Every room, beautifully considered"
          text="From statement sofas to the smallest finishing touches — explore furniture and décor for every corner of your home."
          linkLabel="Browse all products"
          linkTo="/shop"
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length
            return (
              <Link key={c.slug} to={`/shop?category=${c.slug}`} className="group relative block overflow-hidden rounded-2xl">
                <SmartImage
                  src={c.image}
                  alt={c.name}
                  className="aspect-[4/5] sm:aspect-[3/4]"
                  imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-ivory sm:p-5">
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg leading-tight sm:text-2xl">{c.name}</h3>
                    <p className="mt-1 hidden text-xs text-ivory/75 sm:block">{c.blurb}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-wider text-ivory/70 sm:hidden">{count} pieces</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory/15 backdrop-blur transition group-hover:bg-ivory group-hover:text-charcoal">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
