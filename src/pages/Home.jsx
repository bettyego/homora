import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/home/Hero.jsx'
import CategoryGrid from '../components/home/CategoryGrid.jsx'
import FeaturedCollections from '../components/home/FeaturedCollections.jsx'
import WhyHomora from '../components/home/WhyHomora.jsx'
import PromoBanner from '../components/home/PromoBanner.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { products } from '../data/products.js'

export default function Home() {
  const bestsellers = [...products].filter((p) => p.bestseller).sort((a, b) => b.popularity - a.popularity).slice(0, 8)

  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedCollections />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Most loved"
            title="Bestselling pieces"
            text="The designs our customers return to again and again — chosen for comfort, quality and timeless style."
            linkLabel="Shop all bestsellers"
            linkTo="/shop?sort=popular"
          />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-14 flex justify-center">
            <Link to="/shop" className="btn-outline">
              View the full catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <WhyHomora />
      <PromoBanner />
      <Testimonials />
      <Newsletter />
    </>
  )
}
