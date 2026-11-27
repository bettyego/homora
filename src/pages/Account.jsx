import { NavLink, Route, Routes } from 'react-router-dom'
import { LayoutDashboard, Package, History, Heart, MapPin, Settings, RotateCcw } from 'lucide-react'
import Overview from '../components/account/Overview.jsx'
import Orders from '../components/account/Orders.jsx'
import OrderDetail from '../components/account/OrderDetail.jsx'
import OrderHistory from '../components/account/OrderHistory.jsx'
import AccountWishlist from '../components/account/AccountWishlist.jsx'
import Addresses from '../components/account/Addresses.jsx'
import AccountSettings from '../components/account/AccountSettings.jsx'
import NotFound from './NotFound.jsx'
import { useStore } from '../context/StoreContext.jsx'

const TABS = [
  { to: '/account', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/account/orders', label: 'My Orders', icon: Package },
  { to: '/account/history', label: 'Order History', icon: History },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/addresses', label: 'Saved Addresses', icon: MapPin },
  { to: '/account/settings', label: 'Account Settings', icon: Settings },
]

export default function Account() {
  const { customer, resetDemo } = useStore()

  return (
    <div className="container-x py-10 sm:py-14">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-8">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-walnut font-serif text-xl text-ivory">
            {customer.firstName.charAt(0)}
            {customer.lastName.charAt(0)}
          </span>
          <div>
            <p className="eyebrow">My account</p>
            <h1 className="mt-1 text-3xl sm:text-4xl">Welcome back, {customer.firstName}.</h1>
          </div>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Reset all demo data (cart, wishlist, orders, profile and addresses)?')) resetDemo()
          }}
          className="flex items-center gap-2 text-xs font-semibold text-stone hover:text-charcoal"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset demo data
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <nav aria-label="Account" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:overflow-visible">
          <ul className="flex gap-2 lg:sticky lg:top-32 lg:flex-col lg:gap-1">
            {TABS.map(({ to, label, icon: Icon, end }) => (
              <li key={to} className="shrink-0">
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition lg:rounded-xl ${
                      isActive ? 'bg-walnut text-ivory' : 'bg-white text-charcoal ring-1 ring-line hover:bg-sand-light lg:bg-transparent lg:ring-0'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:ref" element={<OrderDetail />} />
            <Route path="history" element={<OrderHistory />} />
            <Route path="wishlist" element={<AccountWishlist />} />
            <Route path="addresses" element={<Addresses />} />
            <Route path="settings" element={<AccountSettings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
