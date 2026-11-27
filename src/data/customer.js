// Demo customer used to seed the account dashboard on first visit.
export const DEMO_CUSTOMER = {
  firstName: 'Amara',
  lastName: 'Nwosu',
  email: 'amara.nwosu@example.com',
  phone: '+234 800 000 0000',
  memberSince: '2025-03-14',
  preferences: { newsletter: true, orderUpdates: true, smsAlerts: false },
}

export const DEMO_ADDRESSES = [
  {
    id: 'addr-home',
    label: 'Home',
    fullName: 'Amara Nwosu',
    phone: '+234 800 000 0000',
    address: '12 Example Crescent, Off Sample Road',
    city: 'Lekki',
    state: 'Lagos',
    isDefault: true,
  },
  {
    id: 'addr-office',
    label: 'Office',
    fullName: 'Amara Nwosu',
    phone: '+234 800 000 0000',
    address: 'Suite 4B, Placeholder Towers',
    city: 'Victoria Island',
    state: 'Lagos',
    isDefault: false,
  },
]

// A previous order so the dashboard has history on first load.
export const DEMO_ORDERS = [
  {
    ref: 'HMR-250918-4821',
    date: '2025-09-18T10:24:00.000Z',
    status: 'Delivered',
    items: [
      { id: 'mira-bedside-table', name: 'Mira Minimalist Bedside Table', price: 145000, qty: 2, colour: 'Natural Oak' },
      { id: 'terra-ceramic-vase', name: 'Terra Ceramic Table Vase', price: 38500, qty: 1, colour: 'Chalk' },
    ],
    subtotal: 328500,
    delivery: 15000,
    total: 343500,
    payment: 'Card Payment',
    customer: {
      fullName: 'Amara Nwosu',
      email: 'amara.nwosu@example.com',
      phone: '+234 800 000 0000',
      address: '12 Example Crescent, Off Sample Road',
      city: 'Lekki',
      state: 'Lagos',
      notes: '',
    },
  },
]
