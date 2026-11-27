import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Search, User, Heart, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import SearchOverlay from './SearchOverlay.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { categories } from '../../data/categories.js'
import { formatNaira } from '../../utils/format.js'
import { FREE_DELIVERY_THRESHOLD } from '../../utils/pricing.js'

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Badge({ count }) {
  if (!count) return null
  return (
    <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-olive px-1 text-[10px] font-bold leading-none text-ivory">
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default function Navbar() {
  const { cartCount, wishlist } = useStore()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  const isHome = pathname === '/'
  const transparent = isHome && !scrolled && !menuOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const iconBtn = `relative flex h-10 w-10 items-center justify-center rounded-full transition ${
    transparent ? 'text-ivory hover:bg-ivory/15' : 'text-charcoal hover:bg-sand-light'
  }`

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="flex h-9 items-center bg-walnut text-ivory">
          <p className="container-x truncate text-center text-[11px] font-medium tracking-wider sm:text-xs">
            Free delivery over {formatNaira(FREE_DELIVERY_THRESHOLD)}
            <span className="hidden sm:inline"> · Nationwide shipping across Nigeria</span>
          </p>
        </div>
        <div
          className={`transition-all duration-500 ${
            transparent ? 'bg-transparent' : 'border-b border-line bg-ivory/95 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur-md'
          }`}
        >
          <nav className="container-x flex h-[68px] items-center justify-between gap-4" aria-label="Main">
            <div className="flex items-center gap-2 lg:hidden">
              <button onClick={() => setMenuOpen((v) => !v)} className={iconBtn} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

            <Logo light={transparent} className="lg:mr-8" />

            <ul className="hidden flex-1 items-center justify-center gap-9 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `link-underline text-[13px] font-semibold uppercase tracking-[0.14em] transition ${
                        transparent ? 'text-ivory/90 hover:text-ivory' : 'text-charcoal/80 hover:text-charcoal'
                      } ${isActive ? 'after:w-full' : ''}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-0.5 sm:gap-1">
              <button onClick={() => setSearchOpen(true)} className={iconBtn} aria-label="Search products">
                <Search className="h-[19px] w-[19px]" />
              </button>
              <Link to="/account" className={`${iconBtn} hidden sm:flex`} aria-label="My account">
                <User className="h-[19px] w-[19px]" />
              </Link>
              <Link to="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlist.length} items`}>
                <Heart className="h-[19px] w-[19px]" />
                <Badge count={wishlist.length} />
              </Link>
              <Link to="/cart" className={iconBtn} aria-label={`Shopping cart, ${cartCount} items`}>
                <ShoppingBag className="h-[19px] w-[19px]" />
                <Badge count={cartCount} />
              </Link>
            </div>
          </nav>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="h-[calc(100dvh-104px)] animate-fade-in overflow-y-auto border-t border-line bg-ivory lg:hidden">
            <div className="container-x py-6">
              <ul className="divide-y divide-line">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) => `flex items-center justify-between py-4 font-serif text-2xl ${isActive ? 'text-walnut' : 'text-charcoal'}`}
                    >
                      {l.label}
                      <ArrowRight className="h-4 w-4 text-stone" />
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink to="/account" className="flex items-center justify-between py-4 font-serif text-2xl text-charcoal">
                    My Account
                    <ArrowRight className="h-4 w-4 text-stone" />
                  </NavLink>
                </li>
              </ul>
              <p className="eyebrow mb-3 mt-8">Shop by category</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/shop?category=${c.slug}`} className="rounded-xl bg-white px-3 py-3 text-sm text-charcoal ring-1 ring-line">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  )
}
