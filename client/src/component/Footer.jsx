import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-gray-500 lg:px-10 lg:flex-row lg:items-center lg:justify-between">
        <p>© 2026 AURELIA. Crafted for the modern wardrobe.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/shop" className="transition hover:text-black">Shop</Link>
          <Link to="/cart" className="transition hover:text-black">Cart</Link>
          <a href="#" className="transition hover:text-black">Customer Care</a>
        </div>
      </div>
    </footer>
  )
}
