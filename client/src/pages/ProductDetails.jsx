import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import products from '../data/products.json'

export default function ProductDetails() {
  const { slug } = useParams()
  const { addToCart } = useCart()

  const product = useMemo(
    () => products.find((item) => item.slug === slug),
    [slug],
  )

  if (!product) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-md">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Product not found</p>
        <h2 className="mt-4 text-3xl font-semibold text-black">This style is not available</h2>
        <Link to="/shop" className="mt-8 inline-flex rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
          <img src={product.secondaryImage || product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="space-y-8 rounded-[2rem] bg-white p-8 shadow-xl lg:p-12">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">{product.category}</p>
            <h1 className="text-4xl font-semibold text-black">{product.name}</h1>
            <p className="text-2xl font-semibold text-black">${product.price}</p>
          </div>

          <p className="text-base leading-8 text-gray-600">{product.description}</p>
          <p className="max-w-xl text-sm leading-7 text-gray-500">{product.details}</p>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              {['Black', 'Sand', 'White'].map((tone) => (
                <span key={tone} className="rounded-full border border-black/10 bg-gray-50 px-4 py-2 text-sm text-gray-700">
                  {tone}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="w-full rounded-2xl bg-black px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-gray-900"
            >
              Add to cart
            </button>
            <Link to="/shop" className="inline-flex text-sm font-semibold uppercase tracking-[0.35em] text-gray-600 transition hover:text-black">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>

      <section className="grid gap-6 rounded-[2rem] bg-white p-8 shadow-xl sm:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold text-black">Fabric & care</h3>
          <p className="mt-3 text-sm leading-7 text-gray-600">Premium materials and gentle details create a soft, effortless drape. Hand wash or dry clean for best results.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-black">Styling notes</h3>
          <p className="mt-3 text-sm leading-7 text-gray-600">Pair with tailored outerwear, simple jewelry, and elevated basics for a quiet luxury look.</p>
        </div>
      </section>
    </div>
  )
}
