import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Eye, HeartHandshake, Leaf, Ruler, Sparkles } from 'lucide-react'
import SmartImage from '../components/SmartImage.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { REASONS } from '../components/home/WhyHomora.jsx'
import { img, PHOTOS } from '../data/images.js'

const VALUES = [
  { icon: Sparkles, title: 'Considered design', text: 'We design slowly and deliberately, favouring proportion, comfort and longevity over passing trends.' },
  { icon: Leaf, title: 'Responsible sourcing', text: 'We work with certified timber suppliers and choose durable materials that age gracefully.' },
  { icon: HeartHandshake, title: 'Honest service', text: 'Transparent pricing, realistic delivery dates and real people who care about your home.' },
  { icon: Ruler, title: 'Made to last', text: 'Every piece is tested for everyday family life — and backed by a two-year warranty.' },
]

const PROCESS = [
  { step: '01', title: 'Design', text: 'Sketched and refined in our studio with comfort, scale and real homes in mind.' },
  { step: '02', title: 'Material selection', text: 'Solid hardwoods, full-grain leathers and performance fabrics are chosen for strength and beauty.' },
  { step: '03', title: 'Craft', text: 'Skilled makers build each frame with time-tested joinery and finish it by hand.' },
  { step: '04', title: 'Quality check', text: 'Every piece is inspected before it leaves the workshop, then delivered and assembled with care.' },
]

export default function About() {
  return (
    <>
      {/* Story hero */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <img src={img(PHOTOS.openLiving, 2000)} alt="Bright, open-plan modern living space" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-charcoal/20" />
        <div className="container-x relative py-28 sm:py-40">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sand">About HOMORA</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">Homes are where life happens. We make them beautiful.</h1>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">Born from a search for furniture that felt like home.</h2>
          </div>
          <div className="space-y-5 leading-relaxed text-stone">
            <p>
              HOMORA began with a simple frustration: it was too hard to find furniture that was beautifully designed, genuinely well made and
              suited to the way we really live. Too often, the choice was between pieces that looked good and pieces that lasted.
            </p>
            <p>
              So we set out to create both. Working with skilled makers and trusted material suppliers, we built a collection of furniture,
              lighting and décor that balances timeless design with everyday comfort — pieces that welcome you home at the end of a long day,
              host your family on Sundays and grow more beautiful with time.
            </p>
            <p>
              Today, HOMORA furnishes homes, apartments, offices and hospitality spaces across Nigeria. Our promise remains the same:
              <span className="font-semibold text-charcoal"> Live Beautifully. Live HOMORA.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-sand-light/60 py-20 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-walnut p-8 text-ivory sm:p-12">
            <Compass className="h-8 w-8 text-sand" strokeWidth={1.3} />
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-sand">Our mission</p>
            <p className="mt-3 font-serif text-2xl leading-snug sm:text-3xl">
              To help people create homes they love, with thoughtfully designed, well-crafted furniture that is a joy to live with every day.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-12">
            <Eye className="h-8 w-8 text-olive" strokeWidth={1.3} />
            <p className="mt-6 eyebrow">Our vision</p>
            <p className="mt-3 font-serif text-2xl leading-snug sm:text-3xl">
              To become Africa’s most loved home living brand — known for timeless design, honest quality and exceptional care.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Brand values</p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">What guides every piece we make.</h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-ivory p-8">
                <Icon className="h-6 w-6 text-walnut" strokeWidth={1.4} />
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="bg-charcoal py-20 text-ivory sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SmartImage src={img(PHOTOS.workshopTools, 1200)} alt="Woodworking tools laid out on a workbench" className="aspect-[4/5] rounded-2xl" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sand">Quality & craftsmanship</p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">Built by hand, made for generations.</h2>
            <p className="mt-5 leading-relaxed text-ivory/70">
              Great furniture starts long before it reaches your home. Here is how every HOMORA piece comes to life.
            </p>
            <ol className="mt-10 space-y-7">
              {PROCESS.map((p) => (
                <li key={p.step} className="flex gap-6 border-t border-ivory/15 pt-6">
                  <span className="font-serif text-2xl text-sand">{p.step}</span>
                  <div>
                    <h3 className="text-xl">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ivory/70">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Why shop */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why shop with HOMORA</p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">A better way to furnish your home.</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <Icon className="h-6 w-6 text-olive" strokeWidth={1.4} />
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/shop" className="btn-primary">Shop the collection <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/contact" className="btn-outline">Talk to a stylist</Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
