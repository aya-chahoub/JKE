import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import products from '../data/products.json'
import ProductCard from '../component/ProductCard.jsx'

const featured = products.slice(0, 4)

export default function Home() {
  const { addToCart } = useCart()

  return (
    <div className="space-y-16">
      <section className="rounded-[2rem] bg-white px-6 py-16 shadow-xl md:px-12 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex rounded-full bg-[#E8CFC1] px-4 py-2 text-xs uppercase tracking-[0.35em] text-black">
              new collection
            </span>
            <div className="space-y-5">
              <h1 className="max-w-2xl text-4xl font-semibold uppercase tracking-tight text-black sm:text-5xl">
                The future of refined fashion.
              </h1>
              <p className="max-w-xl text-base leading-8 text-gray-600">
                Discover minimalist silhouettes, tactile textures, and quiet luxury designed for the modern wardrobe.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-2xl bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                Shop the collection
              </Link>
              <Link
                to="/product/linen-tailored-blazer"
                className="inline-flex items-center justify-center rounded-2xl border border-black px-6 py-4 text-sm font-semibold text-black transition hover:bg-gray-100"
              >
                Explore pieces
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#F5F5F5]">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1100&q=80"
              alt="Fashion hero"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Featured edit</p>
            <h2 className="mt-2 text-3xl font-semibold text-black sm:text-4xl">Luxurious essentials</h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold uppercase tracking-[0.35em] text-black transition hover:text-gray-700"
          >
            Browse all styles
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <div key={product.id} className="rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <img src={product.image} alt={product.name} className="h-72 w-full rounded-3xl object-cover" />
              <div className="mt-5 space-y-3">
                <h3 className="text-lg font-semibold text-black">{product.name}</h3>
                <p className="text-sm text-gray-600">{product.category}</p>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-black">${product.price}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-900"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
