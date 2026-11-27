import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { img, PHOTOS } from '../../data/images.js'

export default function PromoBanner() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-charcoal text-ivory">
          <img
            src={img(PHOTOS.chandelierDining, 1800)}
            alt="Elegant dining room with chandelier and upholstered chairs"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/10" />
          <div className="relative max-w-xl px-6 py-16 sm:px-12 sm:py-24">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-sand">Limited time · The Gather Event</p>
            <h2 className="text-4xl leading-[1.05] sm:text-5xl">Up to 15% off dining &amp; entertaining.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-ivory/80">
              Set the table for the festive season. Solid oak tables, sculptural chairs and warm lighting — plus complimentary delivery on orders over ₦1.5m.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop?category=dining-room" className="btn-light">
                Shop Dining <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/collections#gather-dining" className="btn-outline-light">
                View Lookbook
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
