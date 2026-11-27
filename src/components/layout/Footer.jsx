import { Link } from 'react-router-dom'
import { Truck, ShieldCheck, RefreshCcw, Headphones } from 'lucide-react'
import Logo from './Logo.jsx'
import SocialIcons from '../SocialIcons.jsx'
import { categories } from '../../data/categories.js'

const PERKS = [
  { icon: Truck, title: 'Nationwide Delivery', text: 'White-glove delivery across Nigeria' },
  { icon: ShieldCheck, title: '2-Year Warranty', text: 'On all upholstered & wooden pieces' },
  { icon: RefreshCcw, title: '14-Day Returns', text: 'Change of heart? We make it easy' },
  { icon: Headphones, title: 'Design Support', text: 'Free advice from our stylists' },
]

const COLUMNS = [
  {
    title: 'Shop',
    links: categories.slice(0, 6).map((c) => ({ to: `/shop?category=${c.slug}`, label: c.name })),
  },
  {
    title: 'HOMORA',
    links: [
      { to: '/about', label: 'Our Story' },
      { to: '/collections', label: 'Collections' },
      { to: '/shop?sort=popular', label: 'Bestsellers' },
      { to: '/contact', label: 'Contact Us' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { to: '/account', label: 'My Account' },
      { to: '/account/orders', label: 'Track an Order' },
      { to: '/wishlist', label: 'Wishlist' },
      { to: '/contact#faq', label: 'FAQs & Delivery' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="border-b border-ivory/10">
        <div className="container-x grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-sand" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="mt-0.5 text-sm text-ivory/60">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.4fr_2fr]">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-5 font-serif text-xl text-ivory/90">Live Beautifully. Live HOMORA.</p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/60">
            Premium furniture, interior furnishings and home accessories — thoughtfully designed for the way you live.
          </p>
          <SocialIcons className="mt-6" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-ivory/70 transition hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HOMORA. All rights reserved. Portfolio demonstration project.</p>
          <p>Prices shown in Nigerian Naira (₦) · Demo checkout — no real payments are processed.</p>
        </div>
      </div>
    </footer>
  )
}
