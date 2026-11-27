import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, ChevronDown, Send, CheckCircle2, MessageCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { useToast } from '../context/ToastContext.jsx'

const DETAILS = [
  { icon: Mail, label: 'Email', value: 'hello@[your-domain].com', note: 'Placeholder — replace with your support email' },
  { icon: Phone, label: 'Phone', value: '+234 (0) XXX XXX XXXX', note: 'Placeholder — replace with your support line' },
  { icon: MapPin, label: 'Showroom & office', value: '[Street address], [City], [State], Nigeria', note: 'Placeholder address' },
  { icon: Clock, label: 'Support hours', value: 'Mon – Fri: 9am – 6pm · Sat: 10am – 4pm', note: 'Closed Sundays & public holidays' },
]

const FAQS = [
  { q: 'How long does delivery take?', a: 'Orders within Lagos are typically delivered in 2–4 working days. South-West states take 4–6 working days, and other states including the FCT take 5–8 working days. Made-to-order items may take longer — we will always confirm timelines before dispatch.' },
  { q: 'How much does delivery cost?', a: 'Delivery is ₦15,000 within Lagos, ₦25,000 to other South-West states and ₦35,000 to the rest of Nigeria. Orders over ₦1,500,000 enjoy complimentary delivery nationwide.' },
  { q: 'Do you assemble furniture on delivery?', a: 'Yes. White-glove assembly is included for large items such as beds, wardrobes, dining tables and sofas. Our team will also remove all packaging.' },
  { q: 'What is your returns policy?', a: 'If you change your mind, unused items in original packaging can be returned within 14 days of delivery. Damaged or faulty items are replaced or refunded at no cost to you.' },
  { q: 'Which payment methods do you accept?', a: 'We accept bank transfer, card payments (Visa, Mastercard and Verve) and pay on delivery in selected cities. Please note that this website is a portfolio demo and does not process real payments.' },
  { q: 'Do you offer trade or hospitality pricing?', a: 'Yes — interior designers, developers and hospitality businesses can apply for our trade programme for project pricing and dedicated account support. Select “Trade & hospitality” in the contact form.' },
]

const TOPICS = ['General enquiry', 'Order support', 'Delivery & returns', 'Product information', 'Trade & hospitality']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const EMPTY = { name: '', email: '', phone: '', topic: TOPICS[0], orderRef: '', message: '' }

export default function Contact() {
  const toast = useToast()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!EMAIL_RE.test(form.email.trim())) er.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) er.message = 'Please write a message of at least 10 characters.'
    setErrors(er)
    if (Object.keys(er).length) {
      toast('Please complete the required fields.', 'error')
      return
    }
    try {
      const list = JSON.parse(localStorage.getItem('homora:messages') || '[]')
      localStorage.setItem('homora:messages', JSON.stringify([...list, { ...form, date: new Date().toISOString() }]))
    } catch {
      /* ignore storage errors */
    }
    setSent(true)
    toast('Message sent. Our team will reply within one working day.')
  }

  return (
    <>
      <PageHeader
        eyebrow="We are here to help"
        title="Contact us"
        description="Questions about an order, a product or styling your space? Our customer care team and in-house stylists would love to hear from you."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl">Get in touch</h2>
          <ul className="mt-8 space-y-6">
            {DETAILS.map(({ icon: Icon, label, value, note }) => (
              <li key={label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand-light">
                  <Icon className="h-5 w-5 text-walnut" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <p className="field-label mb-0.5">{label}</p>
                  <p className="break-words font-semibold">{value}</p>
                  <p className="text-xs text-stone">{note}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl bg-walnut p-6 text-ivory">
            <MessageCircle className="h-6 w-6 text-sand" strokeWidth={1.4} />
            <p className="mt-4 font-serif text-2xl">Customer support</p>
            <p className="mt-2 text-sm leading-relaxed text-ivory/75">
              For existing orders, include your order reference (e.g. HMR-250918-4821) so we can help faster. You can also track orders anytime from your account dashboard.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-ivory/85">
              <li>· Average email response: within 1 working day</li>
              <li>· Free virtual styling consultations</li>
              <li>· After-sales care & warranty claims</li>
            </ul>
          </div>
        </div>

        <div className="card p-6 sm:p-10">
          {sent ? (
            <div className="flex flex-col items-center py-12 text-center">
              <CheckCircle2 className="h-14 w-14 text-olive" strokeWidth={1.3} />
              <h2 className="mt-5 text-3xl">Thank you, {form.name.split(' ')[0]}.</h2>
              <p className="mt-3 max-w-sm text-stone">Your message has been received. A member of our team will respond to {form.email} within one working day.</p>
              <button
                onClick={() => {
                  setForm(EMPTY)
                  setSent(false)
                }}
                className="btn-outline mt-8"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="text-3xl">Send us a message</h2>
              <p className="mt-2 text-sm text-stone">Fields marked * are required.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="field-label">Name *</label>
                  <input id="c-name" value={form.name} onChange={set('name')} className={`field ${errors.name ? 'field-error' : ''}`} autoComplete="name" />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="field-label">Email *</label>
                  <input id="c-email" type="email" value={form.email} onChange={set('email')} className={`field ${errors.email ? 'field-error' : ''}`} autoComplete="email" />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="c-phone" className="field-label">Phone</label>
                  <input id="c-phone" type="tel" value={form.phone} onChange={set('phone')} className="field" autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="c-topic" className="field-label">Topic</label>
                  <select id="c-topic" value={form.topic} onChange={set('topic')} className="field cursor-pointer">
                    {TOPICS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                {form.topic === 'Order support' && (
                  <div className="sm:col-span-2">
                    <label htmlFor="c-ref" className="field-label">Order reference</label>
                    <input id="c-ref" value={form.orderRef} onChange={set('orderRef')} placeholder="HMR-XXXXXX-XXXX" className="field" />
                  </div>
                )}
                <div className="sm:col-span-2">
                  <label htmlFor="c-message" className="field-label">Message *</label>
                  <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} className={`field resize-none ${errors.message ? 'field-error' : ''}`} placeholder="How can we help?" />
                  {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
                </div>
              </div>
              <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
                <Send className="h-4 w-4" /> Send message
              </button>
            </form>
          )}
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 border-t border-line bg-sand-light/50 py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-3 text-4xl leading-tight">Frequently asked questions</h2>
            <p className="mt-4 text-stone">Can’t find what you’re looking for? Send us a message and we’ll be happy to help.</p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  aria-expanded={openFaq === i}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-serif text-lg sm:text-xl">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && <p className="animate-fade-in pb-6 pr-8 leading-relaxed text-stone">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
