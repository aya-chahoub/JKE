import { Link } from 'react-router-dom'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="mt-16 border-t border-black/5 bg-[#FAF7F2] py-12 text-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Identity */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-xl font-semibold uppercase tracking-[0.4em] text-black">
              aya
            </Link>
            <p className="max-w-xs text-xs leading-6 text-gray-500">
              Redefining luxury through minimal silhouettes and premium craftsmanship.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-gray-400 transition hover:text-black">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="text-gray-400 transition hover:text-black">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.397 2.966 7.397 6.93 0 4.135-2.607 7.462-6.225 7.462-1.215 0-2.358-.631-2.75-1.378l-1.038 3.953c-.375 1.433-1.388 3.229-2.068 4.331 1.124.348 2.311.537 3.541.537 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-xs text-gray-500 transition hover:text-black">New In</Link></li>
              <li><Link to="/shop" className="text-xs text-gray-500 transition hover:text-black">Dresses</Link></li>
              <li><Link to="/shop" className="text-xs text-gray-500 transition hover:text-black">Accessories</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs text-gray-500 transition hover:text-black">Shipping</a></li>
              <li><a href="#" className="text-xs text-gray-500 transition hover:text-black">Returns</a></li>
              <li><a href="#" className="text-xs text-gray-500 transition hover:text-black">FAQ</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Newsletter</h4>
            <p className="text-[10px] text-gray-500">Subscribe for early access and styling tips.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Email" className="w-full bg-white border border-black/5 rounded-lg px-3 py-2 text-[10px] outline-none focus:border-black/20" />
              <button className="bg-black text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest">OK</button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-black/5 pt-6 md:flex-row">
          <p className="text-[10px] tracking-wider text-gray-400">
            © 2026 AYA. All rights reserved.
          </p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] transition hover:text-black"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
