import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/product/${product.slug}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-black">{product.name}</h3>
            <p className="mt-1 text-sm uppercase tracking-[0.25em] text-gray-500">{product.category}</p>
          </div>
          <p className="text-lg font-semibold text-black">${product.price}</p>
        </div>
        <p className="text-sm leading-6 text-gray-600">{product.description}</p>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="w-full rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
        >
          Add to cart
        </button>
      </div>
    </article>
  )
}
