import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import Rating from '../Rating.jsx'
import { testimonials } from '../../data/testimonials.js'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const go = (dir) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)
  const t = testimonials[index]

  return (
    <section className="border-y border-line bg-white py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-3">Customer stories</p>
          <h2 className="text-3xl leading-tight sm:text-4xl">Loved in homes across Nigeria.</h2>
          <div className="mt-6 flex items-center gap-4">
            <p className="font-serif text-5xl text-walnut">4.9</p>
            <div>
              <Rating value={4.9} />
              <p className="mt-1 text-xs text-stone">from 2,300+ verified reviews</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <figure key={index} className="animate-fade-up">
            <Quote className="h-10 w-10 text-sand" strokeWidth={1.2} />
            <blockquote className="mt-4 font-serif text-2xl leading-snug text-charcoal sm:text-3xl">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-light font-serif text-lg text-walnut">
                {t.name.charAt(0)}
              </span>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-stone">
                  {t.role} · {t.location}
                </p>
              </div>
            </figcaption>
          </figure>

          <div className="mt-10 flex items-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-charcoal">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-charcoal">
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="ml-2 flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-walnut' : 'w-3 bg-sand'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
