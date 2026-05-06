import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="font-display text-xl font-semibold uppercase tracking-[0.35em] text-black">
          AURELIA
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <Link to="/" className="transition hover:text-black">Home</Link>
          <Link to="/shop" className="transition hover:text-black">Shop</Link>
          <Link to="/cart" className="transition hover:text-black">Cart</Link>
          <Link to="/checkout" className="transition hover:text-black">Checkout</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-900"
          >
            Cart
            <span className="inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-full bg-white text-sm text-black">
              {totalItems}
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}
