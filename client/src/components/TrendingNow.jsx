import { trendingProducts } from '../data/landingData.js'
import { useCart } from '../context/CartContext.jsx'

export default function TrendingNow() {
  const { addToCart } = useCart()

  return (
    <section className="space-y-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Trending now</p>
          <h2 className="text-4xl font-semibold text-black sm:text-5xl">The looks everyone is loving.</h2>
        </div>
        <p className="max-w-xl text-sm text-gray-600">
          Fresh favorites with bold details and luxurious textures, ready for every moment.
        </p>
      </div>

      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
        {trendingProducts.map((product) => (
          <article key={product.id} className="min-w-[280px] snap-start rounded-3xl bg-white p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-w-[320px] lg:min-w-[360px]">
            <div className="overflow-hidden rounded-3xl">
              <img src={product.image} alt={product.name} className="h-64 w-full object-cover transition duration-500 hover:scale-105" />
            </div>
            <div className="mt-5 space-y-3">
              <span className="inline-flex rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white">
                Trending
              </span>
              <h3 className="text-xl font-semibold text-black">{product.name}</h3>
              <p className="text-sm text-gray-600">{product.category}</p>
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-semibold text-black">${product.price}</p>
                <button 
                  onClick={() => addToCart(product)}
                  className="rounded-2xl bg-[#E8CFC1] px-4 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-black transition hover:bg-[#dcc7b5]"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
