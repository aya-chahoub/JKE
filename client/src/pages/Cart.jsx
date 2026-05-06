import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, removeFromCart, updateItem, subTotal, totalItems } = useCart()

  if (!items.length) {
    return (
      <div className="rounded-[2rem] bg-white p-12 shadow-xl text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Your cart is empty</p>
        <h2 className="mt-4 text-3xl font-semibold text-black">Make it effortless</h2>
        <p className="mt-4 max-w-xl mx-auto text-gray-600">Add a few premium pieces to your cart and continue building a refined wardrobe.</p>
        <Link to="/shop" className="mt-8 inline-flex rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Cart</p>
        <h1 className="text-4xl font-semibold text-black">Your curated selection</h1>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="space-y-4 rounded-[2rem] bg-white p-6 shadow-xl">
          {items.map((item) => (
            <article key={item.id} className="grid gap-4 rounded-3xl border border-black/10 p-5 sm:grid-cols-[120px_1fr]">
              <img src={item.image} alt={item.name} className="h-32 w-full rounded-3xl object-cover sm:h-full sm:w-32" />
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-black">{item.name}</h2>
                    <p className="text-sm uppercase tracking-[0.35em] text-gray-500">{item.category}</p>
                  </div>
                  <p className="text-lg font-semibold text-black">${item.price}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="text-sm text-gray-600">Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, Number(e.target.value))}
                    className="w-20 rounded-2xl border border-black/10 bg-gray-50 px-3 py-2 text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500 transition hover:text-black"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-xl">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Order summary</p>
            <div className="flex items-center justify-between text-lg font-semibold text-black">
              <span>{totalItems} items</span>
              <span>${subTotal.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-sm leading-7 text-gray-600">Shipping and taxes calculated at checkout.</p>
          <Link
            to="/checkout"
            className="block rounded-2xl bg-black px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-gray-900"
          >
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </div>
  )
}
