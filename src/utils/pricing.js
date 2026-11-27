export const FREE_DELIVERY_THRESHOLD = 1500000

const SOUTH_WEST = ['Ogun', 'Oyo', 'Osun', 'Ondo', 'Ekiti']

export const DELIVERY_ZONES = [
  { label: 'Lagos', fee: 15000, eta: '2–4 working days' },
  { label: 'South-West (Ogun, Oyo, Osun, Ondo, Ekiti)', fee: 25000, eta: '4–6 working days' },
  { label: 'Other states incl. FCT', fee: 35000, eta: '5–8 working days' },
]

export const zoneForState = (state) => {
  if (!state || state === 'Lagos') return DELIVERY_ZONES[0]
  if (SOUTH_WEST.includes(state)) return DELIVERY_ZONES[1]
  return DELIVERY_ZONES[2]
}

export const deliveryFee = (subtotal, state) => {
  if (subtotal <= 0) return 0
  if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0
  return zoneForState(state).fee
}
