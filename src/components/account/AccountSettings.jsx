import { useState } from 'react'
import { useStore } from '../../context/StoreContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^(\+?234|0)[789][01]\d{8}$/

const PREFS = [
  { key: 'newsletter', label: 'Newsletter', text: 'New arrivals, design notes and exclusive offers.' },
  { key: 'orderUpdates', label: 'Order updates by email', text: 'Confirmation, dispatch and delivery notifications.' },
  { key: 'smsAlerts', label: 'SMS delivery alerts', text: 'A text message when your driver is on the way.' },
]

export default function AccountSettings() {
  const { customer, updateCustomer } = useStore()
  const toast = useToast()
  const [form, setForm] = useState({ firstName: customer.firstName, lastName: customer.lastName, email: customer.email, phone: customer.phone })
  const [errors, setErrors] = useState({})
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})

  const saveProfile = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.firstName.trim()) er.firstName = 'Required.'
    if (!form.lastName.trim()) er.lastName = 'Required.'
    if (!EMAIL_RE.test(form.email.trim())) er.email = 'Enter a valid email.'
    if (!PHONE_RE.test(form.phone.replace(/[\s-]/g, ''))) er.phone = 'Enter a valid Nigerian phone number.'
    setErrors(er)
    if (Object.keys(er).length) return
    updateCustomer({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim(), phone: form.phone.trim() })
  }

  const togglePref = (key) => {
    updateCustomer({ preferences: { ...customer.preferences, [key]: !customer.preferences[key] } })
  }

  const changePassword = (e) => {
    e.preventDefault()
    const er = {}
    if (!pw.current) er.current = 'Enter your current password.'
    if (pw.next.length < 8) er.next = 'Use at least 8 characters.'
    if (pw.next !== pw.confirm) er.confirm = 'Passwords do not match.'
    setPwErrors(er)
    if (Object.keys(er).length) return
    setPw({ current: '', next: '', confirm: '' })
    toast('Password updated (demo — nothing is stored).')
  }

  const field = (state, setState, errs, k, label, type = 'text') => (
    <div>
      <label htmlFor={`set-${k}`} className="field-label">{label}</label>
      <input
        id={`set-${k}`}
        type={type}
        value={state[k]}
        onChange={(e) => setState((s) => ({ ...s, [k]: e.target.value }))}
        className={`field ${errs[k] ? 'field-error' : ''}`}
      />
      {errs[k] && <p className="mt-1 text-xs text-red-700">{errs[k]}</p>}
    </div>
  )

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl">Account Settings</h2>
        <p className="mt-1 text-sm text-stone">Update your personal details and preferences.</p>
      </div>

      <form onSubmit={saveProfile} noValidate className="card p-6">
        <p className="font-serif text-xl">Personal information</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {field(form, setForm, errors, 'firstName', 'First name')}
          {field(form, setForm, errors, 'lastName', 'Last name')}
          {field(form, setForm, errors, 'email', 'Email', 'email')}
          {field(form, setForm, errors, 'phone', 'Phone', 'tel')}
        </div>
        <button type="submit" className="btn-primary mt-6 px-6 py-3">Save changes</button>
      </form>

      <section className="card p-6">
        <p className="font-serif text-xl">Communication preferences</p>
        <ul className="mt-4 divide-y divide-line">
          {PREFS.map((p) => {
            const on = Boolean(customer.preferences?.[p.key])
            return (
              <li key={p.key} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-semibold">{p.label}</p>
                  <p className="text-xs text-stone">{p.text}</p>
                </div>
                <button
                  role="switch"
                  aria-checked={on}
                  aria-label={p.label}
                  onClick={() => togglePref(p.key)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-walnut' : 'bg-sand'}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <form onSubmit={changePassword} noValidate className="card p-6">
        <p className="font-serif text-xl">Change password</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {field(pw, setPw, pwErrors, 'current', 'Current password', 'password')}
          {field(pw, setPw, pwErrors, 'next', 'New password', 'password')}
          {field(pw, setPw, pwErrors, 'confirm', 'Confirm password', 'password')}
        </div>
        <button type="submit" className="btn-outline mt-6 px-6 py-3">Update password</button>
      </form>
    </div>
  )
}
