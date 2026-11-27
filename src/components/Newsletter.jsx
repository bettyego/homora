import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useToast } from '../context/ToastContext.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Newsletter() {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const value = email.trim()
    if (!EMAIL_RE.test(value)) {
      setError('Please enter a valid email address.')
      return
    }
    try {
      const list = JSON.parse(localStorage.getItem('homora:newsletter') || '[]')
      if (!list.includes(value)) localStorage.setItem('homora:newsletter', JSON.stringify([...list, value]))
    } catch {
      /* storage unavailable — subscription still confirmed for this session */
    }
    setError('')
    setDone(true)
    toast('You are subscribed. Welcome to HOMORA!')
  }

  return (
    <section className="bg-olive text-ivory">
      <div className="container-x grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-ivory/70">The HOMORA Letter</p>
          <h2 className="text-3xl leading-tight sm:text-4xl">Design notes, new arrivals and 10% off your first order.</h2>
          <p className="mt-3 max-w-md text-ivory/75">Thoughtful inspiration delivered monthly. No clutter — unsubscribe anytime.</p>
        </div>
        {done ? (
          <div className="rounded-2xl border border-ivory/25 p-6">
            <p className="font-serif text-2xl">Thank you for subscribing.</p>
            <p className="mt-2 text-sm text-ivory/75">
              Use code <strong className="text-ivory">HOMORA10</strong> on your first order. We have sent a copy to {email.trim()}.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="w-full">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                placeholder="Your email address"
                className="min-w-0 flex-1 rounded-full border border-ivory/30 bg-ivory/10 px-6 py-4 text-sm text-ivory outline-none placeholder:text-ivory/60 focus:border-ivory"
              />
              <button type="submit" className="btn-light">
                Subscribe <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            {error && <p className="mt-2 pl-4 text-sm text-[#FBE3D6]">{error}</p>}
          </form>
        )}
      </div>
    </section>
  )
}
