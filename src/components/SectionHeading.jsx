import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function SectionHeading({ eyebrow, title, text, linkLabel, linkTo, center = false }) {
  return (
    <div className={`mb-10 flex flex-col gap-4 sm:mb-14 ${center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
      <div className={center ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">{title}</h2>
        {text && <p className="mt-3 leading-relaxed text-stone">{text}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-charcoal">
          <span className="link-underline">{linkLabel}</span>
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}
