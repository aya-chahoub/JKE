import { categories } from '../data/landingData.js'

export default function CategoriesSection() {
  return (
    <section className="space-y-10">
      <div className="space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#A3B18A]">Categories</p>
        <h2 className="text-4xl font-semibold text-black sm:text-5xl">Shop by collection</h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-gray-600">
          Explore our curated categories for elegant styling from dresses to accessories.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <article key={category.name} className="group relative overflow-hidden rounded-3xl shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <img src={category.image} alt={category.name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-start justify-end p-6 text-white">
              <h3 className="mt-6 text-3xl font-semibold tracking-tight">{category.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
