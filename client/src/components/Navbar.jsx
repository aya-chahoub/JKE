import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { Link } from 'react-router-dom'

export default function Navbar({ onCartClick }) {
  const { totalItems } = useCart()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md transition">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1 lg:px-10">
        <Link to="/" className="font-display text-base font-semibold uppercase tracking-[0.4em] text-black">
          AYA 
        </Link>
        
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-gray-600 md:flex">
          <Link to="/" className="transition duration-200 hover:text-black">Home</Link>
          <Link to="/shop" className="transition duration-200 hover:text-black">Shop</Link>
          <a href="#new" className="transition duration-200 hover:text-black">New</a>
          <a href="#contact" className="transition duration-200 hover:text-black">Contact</a>
        </nav>
        
        <div className="flex items-center gap-2">
          <div className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-48 sm:w-64' : 'w-9'}`}>
            {isSearchOpen && (
              <input
                type="text"
                placeholder="Search..."
                className="h-9 w-full rounded-xl border border-black/10 bg-gray-50 pl-4 pr-10 text-xs focus:border-black/20 focus:outline-none"
                autoFocus
                onBlur={() => setIsSearchOpen(false)}
              />
            )}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`${isSearchOpen ? 'absolute right-0' : ''} flex h-9 w-9 items-center justify-center rounded-xl text-gray-600 transition duration-200 hover:text-black`}
            >
              <span className="sr-only">Search</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          
          <button 
            onClick={onCartClick}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-black transition duration-200 hover:bg-gray-50 hover:border-black/20"
          >
            <span className="sr-only">View cart</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.2 6h12.4m-11.2-6L6.2 5M16 21a1 1 0 100-2 1 1 0 000 2zm-8 0a1 1 0 100-2 1 1 0 000 2z" />
            </svg>
            <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E8CFC1] text-[10px] font-bold text-black">
              {totalItems}
            </span>
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-gray-600 transition duration-200 hover:text-black md:hidden"
          >
            <span className="sr-only">Menu</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-black/5 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="transition duration-200 hover:text-black">Home</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="transition duration-200 hover:text-black">Shop</Link>
            <a href="#new" onClick={() => setIsMobileMenuOpen(false)} className="transition duration-200 hover:text-black">New</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="transition duration-200 hover:text-black">Contact</a>
          </nav>
        </div>
      )}
    </header>
  )
}
