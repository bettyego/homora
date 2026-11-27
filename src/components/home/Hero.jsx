import { Link } from 'react-router-dom'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { img, PHOTOS } from '../../data/images.js'

const STATS = [
  { value: '12k+', label: 'Homes furnished' },
  { value: '4.9/5', label: 'Average rating' },
  { value: '36', label: 'States delivered' },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-end overflow-hidden bg-charcoal text-ivory sm:min-h-[720px] lg:h-screen lg:max-h-[960px]">
      <img
        src={img(PHOTOS.heroLiving, 2200)}
        srcSet={`${img(PHOTOS.heroLiving, 900)} 900w, ${img(PHOTOS.heroLiving, 1600)} 1600w, ${img(PHOTOS.heroLiving, 2400)} 2400w`}
        sizes="100vw"
        alt="A warm, sunlit living room furnished with a low sofa, walnut coffee table and leather lounge chair"
        className="absolute inset-0 h-full w-full scale-105 animate-[fade-in_1.2s_ease-out_both] object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/30" />

      <div className="container-x relative pb-14 pt-40 sm:pb-20">
        <div className="max-w-3xl">
          <p className="mb-5 animate-fade-up text-[11px] font-semibold uppercase tracking-[0.3em] text-sand">
            New Season · Living Collection
          </p>
          <h1 className="animate-fade-up text-[2.75rem] leading-[1.02] [animation-delay:100ms] sm:text-6xl lg:text-[5.25rem]">
            Make Every Space Feel Like Home.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ivory/85 [animation-delay:200ms] sm:text-lg">
            Thoughtfully designed furniture and timeless pieces that bring comfort, character and beauty into your everyday living.
          </p>
          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <Link to="/collections" className="btn-light">
              Explore Collection <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/shop?sort=popular" className="btn-outline-light">
              Shop Bestsellers
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-8 border-t border-ivory/20 pt-6">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-2xl sm:text-3xl">{s.value}</dd>
                <dd className="text-xs uppercase tracking-wider text-ivory/60">{s.label}</dd>
              </div>
            ))}
          </dl>
          <a href="#categories" className="hidden items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/70 transition hover:text-ivory sm:flex">
            Scroll to explore <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
