import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Landmark, CreditCard, Banknote, Lock, ShoppingBag, AlertCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { Totals, MiniLineItems } from '../components/OrderSummary.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { NIGERIAN_STATES } from '../data/nigeria.js'
import { deliveryFee, zoneForState } from '../utils/pricing.js'

const PAYMENTS = [
  { value: 'Bank Transfer', icon: Landmark, text: 'Transfer to our account. Your order ships once payment is confirmed.' },
  { value: 'Card Payment', icon: CreditCard, text: 'Pay securely with Visa, Mastercard or Verve (demo only).' },
  { value: 'Pay on Delivery', icon: Banknote, text: 'Pay by POS or transfer when your order arrives. Lagos & Abuja only.' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^(\+?234|0)[789][01]\d{8}$/

export function validateDelivery(form) {
  const e = {}
  if (form.fullName.trim().length < 3) e.fullName = 'Please enter your full name.'
  if (!EMAIL_RE.test(form.email.trim())) e.email = 'Please enter a valid email address.'
  if (!PHONE_RE.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid Nigerian phone number, e.g. 0803 123 4567.'
  if (form.address.trim().length < 6) e.address = 'Please enter your street address.'
  if (form.city.trim().length < 2) e.city = 'Please enter your city or area.'
  if (!form.state) e.state = 'Please select your state.'
  return e
}

function Field({ id, label, error, children, optional }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {optional ? <span className="font-normal normal-case tracking-normal text-stone/70">(optional)</span> : <span className="text-walnut">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
          <AlertCircle className="h-3 w-3" /> {error}
        </p>
      )}
    </div>
  )
}

export default function Checkout() {
  const navigate = useNavigate()
  const toast = useToast()
  const { cartItems, subtotal, placeOrder, customer, addresses, deliveryState, setDeliveryState } = useStore()
  const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0]

  const [form, setForm] = useState(() => ({
    fullName: defaultAddress?.fullName || `${customer.firstName} ${customer.lastName}`,
    email: customer.email,
    phone: defaultAddress?.phone || customer.phone,
    address: defaultAddress?.address || '',
    city: defaultAddress?.city || '',
    state: defaultAddress?.state || deliveryState || '',
    notes: '',
  }))
  const [payment, setPayment] = useState('Card Payment')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  // Keep cart delivery estimate in sync with the chosen state.
  useEffect(() => {
    if (form.state) setDeliveryState(form.state)
  }, [form.state, setDeliveryState])

  const delivery = useMemo(() => deliveryFee(subtotal, form.state), [subtotal, form.state])

  if (!cartItems.length && !submitting) {
    return (
      <EmptyState icon={ShoppingBag} title="Nothing to check out yet" text="Your cart is empty. Add a few pieces you love and come back to complete your order." actionLabel="Browse the Shop" />
    )
  }

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const applySaved = (id) => {
    const a = addresses.find((x) => x.id === id)
    if (!a) return
    setForm((f) => ({ ...f, fullName: a.fullName, phone: a.phone, address: a.address, city: a.city, state: a.state }))
    setErrors({})
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateDelivery(form)
    if (payment === 'Pay on Delivery' && form.state && !['Lagos', 'FCT - Abuja'].includes(form.state)) {
      found.payment = 'Pay on Delivery is only available in Lagos and Abuja. Please choose another method.'
    }
    setErrors(found)
    if (Object.keys(found).length) {
      toast('Please correct the highlighted fields.', 'error')
      const first = document.getElementById(Object.keys(found)[0])
      first?.focus()
      return
    }
    setSubmitting(true)
    // Simulate a short processing delay for a realistic experience.
    setTimeout(() => {
      const order = placeOrder({ ...form, fullName: form.fullName.trim(), email: form.email.trim() }, payment)
      toast('Order placed successfully. Thank you for shopping with HOMORA!')
      navigate(`/order-confirmation/${order.ref}`, { replace: true })
    }, 900)
  }

  const inputProps = (key) => ({
    id: key,
    value: form[key],
    onChange: update(key),
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    className: `field ${errors[key] ? 'field-error' : ''}`,
  })

  return (
    <>
      <PageHeader title="Checkout" description="Complete your delivery details and choose a payment method." crumbs={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />

      <form onSubmit={submit} noValidate className="container-x grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_400px] lg:gap-14">
        <div className="space-y-10">
          <section>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl"><span className="mr-2 text-sand">01</span>Delivery details</h2>
              {addresses.length > 0 && (
                <select onChange={(e) => applySaved(e.target.value)} defaultValue="" className="field w-auto cursor-pointer py-2 text-xs" aria-label="Use a saved address">
                  <option value="" disabled>Use a saved address…</option>
                  {addresses.map((a) => (
                    <option key={a.id} value={a.id}>{a.label} — {a.city}</option>
                  ))}
                </select>
              )}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="fullName" label="Full name" error={errors.fullName}>
                  <input {...inputProps('fullName')} autoComplete="name" placeholder="e.g. Chiamaka Eze" />
                </Field>
              </div>
              <Field id="email" label="Email" error={errors.email}>
                <input {...inputProps('email')} type="email" autoComplete="email" placeholder="you@example.com" />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <input {...inputProps('phone')} type="tel" autoComplete="tel" placeholder="0803 123 4567" />
              </Field>
              <div className="sm:col-span-2">
                <Field id="address" label="Delivery address" error={errors.address}>
                  <input {...inputProps('address')} autoComplete="street-address" placeholder="House number, street name, estate" />
                </Field>
              </div>
              <Field id="city" label="City / Area" error={errors.city}>
                <input {...inputProps('city')} autoComplete="address-level2" placeholder="e.g. Ikeja" />
              </Field>
              <Field id="state" label="State" error={errors.state}>
                <select {...inputProps('state')} className={`${inputProps('state').className} cursor-pointer`}>
                  <option value="">Select state</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="notes" label="Additional delivery instructions" optional>
                  <textarea {...inputProps('notes')} rows={3} placeholder="Gate code, landmark, preferred delivery time…" className="field resize-none" />
                </Field>
              </div>
            </div>
            {form.state && (
              <p className="mt-4 text-sm text-stone">
                Estimated delivery to {form.state}: <strong className="text-charcoal">{zoneForState(form.state).eta}</strong>
              </p>
            )}
          </section>

          <section>
            <h2 className="mb-6 text-2xl sm:text-3xl"><span className="mr-2 text-sand">02</span>Payment method</h2>
            <div className="grid gap-3" role="radiogroup" aria-label="Payment method">
              {PAYMENTS.map(({ value, icon: Icon, text }) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-start gap-4 rounded-2xl border bg-white p-5 transition ${payment === value ? 'border-walnut ring-2 ring-walnut/10' : 'border-line hover:border-sand'}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={value}
                    checked={payment === value}
                    onChange={() => {
                      setPayment(value)
                      setErrors((er) => ({ ...er, payment: undefined }))
                    }}
                    className="mt-1 h-4 w-4 accent-walnut"
                  />
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-olive" strokeWidth={1.5} />
                  <span>
                    <span className="block font-semibold">{value}</span>
                    <span className="mt-0.5 block text-sm text-stone">{text}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.payment && (
              <p id="payment" tabIndex={-1} className="mt-3 flex items-center gap-1 text-sm text-red-700">
                <AlertCircle className="h-4 w-4" /> {errors.payment}
              </p>
            )}
            {payment === 'Card Payment' && (
              <p className="mt-4 rounded-xl bg-sand-light/60 p-4 text-sm text-stone">
                This is a portfolio demo — no card details are collected and no real payment is processed.
              </p>
            )}
            {payment === 'Bank Transfer' && (
              <p className="mt-4 rounded-xl bg-sand-light/60 p-4 text-sm text-stone">
                Demo bank details will be shown on your confirmation page. Use your order reference as the transfer narration.
              </p>
            )}
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl">Your order</h2>
              <Link to="/cart" className="text-xs font-semibold underline underline-offset-4">Edit cart</Link>
            </div>
            <div className="mt-6 max-h-80 overflow-y-auto pr-1">
              <MiniLineItems items={cartItems} />
            </div>
            <div className="mt-4 border-t border-line pt-6">
              <Totals subtotal={subtotal} delivery={delivery} total={subtotal + delivery} />
            </div>
            <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full">
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" /> Placing order…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Place Order
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-stone">By placing your order you agree to our terms of sale (demo).</p>
          </div>
        </aside>
      </form>
    </>
  )
}
