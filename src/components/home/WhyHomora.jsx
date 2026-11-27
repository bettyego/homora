import { Hammer, Gem, Leaf, Truck, MessageCircleHeart } from 'lucide-react'
import SmartImage from '../SmartImage.jsx'
import { img, PHOTOS } from '../../data/images.js'

export const REASONS = [
  { icon: Hammer, title: 'Quality craftsmanship', text: 'Every piece is built by skilled makers using time-tested joinery and finished by hand.' },
  { icon: Gem, title: 'Timeless designs', text: 'Considered silhouettes that outlast trends — designed to be loved for decades, not seasons.' },
  { icon: Leaf, title: 'Premium materials', text: 'Solid hardwoods, full-grain leathers and performance fabrics, responsibly sourced.' },
  { icon: Truck, title: 'Reliable delivery', text: 'White-glove delivery and assembly across Nigeria, with real-time order updates.' },
  { icon: MessageCircleHeart, title: 'Customer support', text: 'Friendly experts and free styling advice before, during and long after your purchase.' },
]

export default function WhyHomora() {
  return (
    <section className="bg-walnut text-ivory">
      <div className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <SmartImage src={img(PHOTOS.loftLounge, 1200)} alt="Furnished loft lounge with sofas and armchairs" className="aspect-[4/5] rounded-2xl" />
          <div className="absolute -bottom-6 right-4 max-w-[240px] rounded-2xl bg-ivory p-5 text-charcoal shadow-xl sm:-right-6">
            <p className="font-serif text-4xl text-walnut">2-year</p>
            <p className="mt-1 text-sm text-stone">warranty on every upholstered and solid-wood piece.</p>
          </div>
        </div>
        <div className="lg:py-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-sand">Why choose HOMORA</p>
          <h2 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">Furniture made to live with, not just look at.</h2>
          <ul className="mt-10 space-y-7">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/20">
                  <Icon className="h-5 w-5 text-sand" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
