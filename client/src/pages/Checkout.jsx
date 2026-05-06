import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { subTotal, totalItems } = useCart()
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Checkout</p>
        <h1 className="text-4xl font-semibold text-black">Complete your order</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
          className="space-y-8 rounded-[2rem] bg-white p-8 shadow-xl"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block text-sm font-medium text-gray-700">
              Full name
              <input className="mt-3 w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="Olivia Hart" />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Email address
              <input className="mt-3 w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="olivia@example.com" />
            </label>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block text-sm font-medium text-gray-700">
              Shipping address
              <input className="mt-3 w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="123 Rue Saint-Honoré" />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              City
              <input className="mt-3 w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="Paris" />
            </label>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block text-sm font-medium text-gray-700">
              Postal code
              <input className="mt-3 w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="75001" />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Country
              <input className="mt-3 w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="France" />
            </label>
          </div>

          <button className="w-full rounded-2xl bg-black px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-gray-900">
            Place order
          </button>

          {submitted && (
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800">
              Thank you — your order is being prepared. Expect a confirmation email shortly.
            </div>
          )}
        </form>

        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-xl">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Summary</p>
            <div className="flex items-center justify-between text-lg font-semibold text-black">
              <span>{totalItems} items</span>
              <span>${subTotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="space-y-4 rounded-3xl bg-gray-50 p-6">
            <p className="text-sm text-gray-600">Aurelia offers premium pieces with modern tailoring and thoughtful finishes.</p>
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Delivery</p>
            <p className="text-sm text-gray-600">Standard shipping arrives in 2-4 business days.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
