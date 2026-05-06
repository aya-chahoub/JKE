import { products } from '../data/landingData.js'
import { useCart } from '../context/CartContext.jsx'

export default function FeaturedProducts() {
  const { addToCart } = useCart()

  return (
    <section id="shop" className="space-y-10">
      <div className="space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#A3B18A]">Featured edit</p>
        <h2 className="text-4xl font-semibold text-black sm:text-5xl">A colorful edit for every wardrobe.</h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-gray-600">
          Explore our latest collection of dresses, denim, accessories, and statement sunglasses.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <article key={product.id} className="group overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative overflow-hidden">
              <img src={product.image} alt={product.name} className="h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-gray-400">{product.category}</p>
                  <h3 className="mt-2 text-lg font-semibold text-black">{product.name}</h3>
                </div>
                <p className="text-lg font-semibold text-black">${product.price}</p>
              </div>
              <button 
                onClick={() => addToCart(product)}
                className="w-full opacity-0 transition duration-300 group-hover:opacity-100"
              >
                <span className="inline-flex w-full justify-center rounded-2xl bg-black px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-gray-800">
                  Add to cart
                </span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
