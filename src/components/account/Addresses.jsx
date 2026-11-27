import { useState } from 'react'
import { MapPin, Plus, Pencil, Trash2, Star, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'
import { NIGERIAN_STATES } from '../../data/nigeria.js'

const EMPTY = { label: '', fullName: '', phone: '', address: '', city: '', state: '', isDefault: false }
const PHONE_RE = /^(\+?234|0)[789][01]\d{8}$/

function AddressForm({ initial, onCancel, onSave }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.type === 'change' && e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.label.trim()) er.label = 'Give this address a name, e.g. Home.'
    if (form.fullName.trim().length < 3) er.fullName = 'Enter the recipient’s full name.'
    if (!PHONE_RE.test(form.phone.replace(/[\s-]/g, ''))) er.phone = 'Enter a valid Nigerian phone number.'
    if (form.address.trim().length < 6) er.address = 'Enter the street address.'
    if (form.city.trim().length < 2) er.city = 'Enter the city or area.'
    if (!form.state) er.state = 'Select a state.'
    setErrors(er)
    if (Object.keys(er).length) return
    onSave(form)
  }

  const input = (k, props = {}) => (
    <div className={props.wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`addr-${k}`} className="field-label">{props.label}</label>
      {props.select ? (
        <select id={`addr-${k}`} value={form[k]} onChange={set(k)} className={`field cursor-pointer ${errors[k] ? 'field-error' : ''}`}>
          <option value="">Select state</option>
          {NIGERIAN_STATES.map((s) => <option key={s}>{s}</option>)}
        </select>
      ) : (
        <input id={`addr-${k}`} value={form[k]} onChange={set(k)} placeholder={props.placeholder} className={`field ${errors[k] ? 'field-error' : ''}`} />
      )}
      {errors[k] && <p className="mt-1 text-xs text-red-700">{errors[k]}</p>}
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="card mt-6 p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-serif text-2xl">{initial.id ? 'Edit address' : 'New address'}</p>
        <button type="button" onClick={onCancel} aria-label="Cancel" className="rounded-full p-2 hover:bg-sand-light"><X className="h-4 w-4" /></button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {input('label', { label: 'Address name', placeholder: 'Home, Office…' })}
        {input('fullName', { label: 'Recipient name', placeholder: 'Full name' })}
        {input('phone', { label: 'Phone', placeholder: '0803 123 4567' })}
        {input('city', { label: 'City / Area', placeholder: 'e.g. Ikeja' })}
        {input('address', { label: 'Street address', placeholder: 'House number, street, estate', wide: true })}
        {input('state', { label: 'State', select: true })}
        <label className="flex items-center gap-3 self-end pb-3 text-sm">
          <input type="checkbox" checked={form.isDefault} onChange={set('isDefault')} className="h-4 w-4 accent-walnut" />
          Set as default address
        </label>
      </div>
      <div className="mt-6 flex gap-3">
        <button type="submit" className="btn-primary px-6 py-3">Save address</button>
        <button type="button" onClick={onCancel} className="btn-outline px-6 py-3">Cancel</button>
      </div>
    </form>
  )
}

export default function Addresses() {
  const { addresses, saveAddress, deleteAddress, setDefaultAddress } = useStore()
  const [editing, setEditing] = useState(null)

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl">Saved Addresses</h2>
          <p className="mt-1 text-sm text-stone">Manage where your orders are delivered.</p>
        </div>
        {!editing && (
          <button onClick={() => setEditing(EMPTY)} className="btn-primary px-5 py-3">
            <Plus className="h-4 w-4" /> Add address
          </button>
        )}
      </div>

      {editing && (
        <AddressForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onSave={(a) => {
            saveAddress(a)
            setEditing(null)
          }}
        />
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {addresses.map((a) => (
          <div key={a.id} className={`card p-6 ${a.isDefault ? 'border-walnut' : ''}`}>
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="h-4 w-4 text-olive" /> {a.label}
              </p>
              {a.isDefault && <span className="rounded-full bg-walnut px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ivory">Default</span>}
            </div>
            <address className="mt-3 text-sm not-italic leading-relaxed text-stone">
              {a.fullName}<br />{a.address}<br />{a.city}, {a.state}<br />{a.phone}
            </address>
            <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4 text-xs font-semibold">
              <button onClick={() => setEditing(a)} className="flex items-center gap-1.5 hover:text-walnut"><Pencil className="h-3.5 w-3.5" /> Edit</button>
              {!a.isDefault && (
                <button onClick={() => setDefaultAddress(a.id)} className="flex items-center gap-1.5 hover:text-walnut"><Star className="h-3.5 w-3.5" /> Make default</button>
              )}
              <button
                onClick={() => window.confirm(`Delete the "${a.label}" address?`) && deleteAddress(a.id)}
                className="flex items-center gap-1.5 text-stone hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
        {!addresses.length && !editing && (
          <p className="card p-6 text-sm text-stone md:col-span-2">No saved addresses yet. Add one to speed up checkout.</p>
        )}
      </div>
    </div>
  )
}
