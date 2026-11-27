import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { getProduct } from '../data/products.js'
import { DEMO_ADDRESSES, DEMO_CUSTOMER, DEMO_ORDERS } from '../data/customer.js'
import { deliveryFee } from '../utils/pricing.js'
import { generateOrderRef } from '../utils/format.js'
import { useToast } from './ToastContext.jsx'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const toast = useToast()
  const [cart, setCart] = useLocalStorage('homora:cart', [])
  const [wishlist, setWishlist] = useLocalStorage('homora:wishlist', [])
  const [orders, setOrders] = useLocalStorage('homora:orders', DEMO_ORDERS)
  const [customer, setCustomer] = useLocalStorage('homora:customer', DEMO_CUSTOMER)
  const [addresses, setAddresses] = useLocalStorage('homora:addresses', DEMO_ADDRESSES)
  const [deliveryState, setDeliveryState] = useLocalStorage('homora:delivery-state', 'Lagos')

  /* ---------- Cart ---------- */
  // Cart lines are keyed by product + colour so the same item in two colours is two lines.
  const cartItems = useMemo(
    () =>
      cart
        .map((line) => {
          const product = getProduct(line.id)
          return product ? { ...line, product, lineTotal: product.price * line.qty } : null
        })
        .filter(Boolean),
    [cart],
  )

  const cartCount = cartItems.reduce((sum, l) => sum + l.qty, 0)
  const subtotal = cartItems.reduce((sum, l) => sum + l.lineTotal, 0)
  const delivery = deliveryFee(subtotal, deliveryState)
  const total = subtotal + delivery

  const addToCart = useCallback(
    (product, qty = 1, colour) => {
      if (product.stock === 'Out of Stock') {
        toast(`${product.name} is currently out of stock.`, 'error')
        return
      }
      const chosen = colour || product.colours?.[0]?.name || null
      const key = `${product.id}::${chosen}`
      setCart((prev) => {
        const existing = prev.find((l) => l.key === key)
        if (existing) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, 10) } : l))
        return [...prev, { key, id: product.id, colour: chosen, qty: Math.min(qty, 10) }]
      })
      toast(`${product.name} added to your cart.`)
    },
    [setCart, toast],
  )

  const updateQty = useCallback(
    (key, qty) => {
      if (qty < 1) return
      setCart((prev) => prev.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 10) } : l)))
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (key) => {
      const line = cartItems.find((l) => l.key === key)
      setCart((prev) => prev.filter((l) => l.key !== key))
      if (line) toast(`${line.product.name} removed from cart.`, 'info')
    },
    [cartItems, setCart, toast],
  )

  const clearCart = useCallback(() => setCart([]), [setCart])

  /* ---------- Wishlist ---------- */
  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist])

  const toggleWishlist = useCallback(
    (product) => {
      const exists = wishlist.includes(product.id)
      setWishlist((prev) => (exists ? prev.filter((x) => x !== product.id) : [...prev, product.id]))
      toast(exists ? `Removed ${product.name} from your wishlist.` : `Saved ${product.name} to your wishlist.`, exists ? 'info' : 'success')
    },
    [wishlist, setWishlist, toast],
  )

  const wishlistProducts = useMemo(() => wishlist.map(getProduct).filter(Boolean), [wishlist])

  /* ---------- Orders ---------- */
  const placeOrder = useCallback(
    (details, payment) => {
      const order = {
        ref: generateOrderRef(),
        date: new Date().toISOString(),
        status: payment === 'Bank Transfer' ? 'Awaiting Payment' : 'Processing',
        items: cartItems.map((l) => ({ id: l.id, name: l.product.name, price: l.product.price, qty: l.qty, colour: l.colour })),
        subtotal,
        delivery: deliveryFee(subtotal, details.state),
        total: subtotal + deliveryFee(subtotal, details.state),
        payment,
        customer: details,
      }
      setOrders((prev) => [order, ...prev])
      setCart([])
      return order
    },
    [cartItems, subtotal, setOrders, setCart],
  )

  const getOrder = useCallback((ref) => orders.find((o) => o.ref === ref), [orders])

  /* ---------- Account ---------- */
  const updateCustomer = useCallback(
    (patch) => {
      setCustomer((prev) => ({ ...prev, ...patch }))
      toast('Your account details have been updated.')
    },
    [setCustomer, toast],
  )

  const saveAddress = useCallback(
    (address) => {
      setAddresses((prev) => {
        let next = address.id ? prev.map((a) => (a.id === address.id ? address : a)) : [...prev, { ...address, id: `addr-${Date.now()}` }]
        if (address.isDefault || next.length === 1) {
          const defaultId = address.id || next[next.length - 1].id
          next = next.map((a) => ({ ...a, isDefault: a.id === defaultId }))
        }
        if (!next.some((a) => a.isDefault)) next[0] = { ...next[0], isDefault: true }
        return next
      })
      toast(address.id ? 'Address updated.' : 'New address saved.')
    },
    [setAddresses, toast],
  )

  const deleteAddress = useCallback(
    (id) => {
      setAddresses((prev) => {
        const next = prev.filter((a) => a.id !== id)
        if (next.length && !next.some((a) => a.isDefault)) next[0] = { ...next[0], isDefault: true }
        return next
      })
      toast('Address removed.', 'info')
    },
    [setAddresses, toast],
  )

  const setDefaultAddress = useCallback(
    (id) => {
      setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })))
      toast('Default address updated.')
    },
    [setAddresses, toast],
  )

  const resetDemo = useCallback(() => {
    setCart([])
    setWishlist([])
    setOrders(DEMO_ORDERS)
    setCustomer(DEMO_CUSTOMER)
    setAddresses(DEMO_ADDRESSES)
    setDeliveryState('Lagos')
    toast('Demo data has been reset.', 'info')
  }, [setCart, setWishlist, setOrders, setCustomer, setAddresses, setDeliveryState, toast])

  const value = {
    cartItems,
    cartCount,
    subtotal,
    delivery,
    total,
    deliveryState,
    setDeliveryState,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    wishlist,
    wishlistProducts,
    isWishlisted,
    toggleWishlist,
    orders,
    placeOrder,
    getOrder,
    customer,
    updateCustomer,
    addresses,
    saveAddress,
    deleteAddress,
    setDefaultAddress,
    resetDemo,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
