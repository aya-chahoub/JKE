import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#333333]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
