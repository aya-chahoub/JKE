import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import CategoriesSection from './components/CategoriesSection.jsx'
import CollectionBanner from './components/CollectionBanner.jsx'
import FeaturedProducts from './components/FeaturedProducts.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Newsletter from './components/Newsletter.jsx'
import Testimonials from './components/Testimonials.jsx'
import TrendingNow from './components/TrendingNow.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import CartSidebar from './components/CartSidebar.jsx'
import Cart from './pages/Cart.jsx'
import Shop from './pages/Shop.jsx'

function LandingPage() {
  return (
    <>
      <Hero />
      <div className="space-y-20">
        <CategoriesSection />
        <FeaturedProducts />
        <TrendingNow />
        <CollectionBanner />
        <WhyChoose />
        <Testimonials />
        <Newsletter />
      </div>
    </>
  )
}

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#333333]">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}
