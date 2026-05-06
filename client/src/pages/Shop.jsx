import { useMemo, useState } from 'react'
import products from '../data/products.json'
import FiltersSidebar from '../component/FiltersSidebar.jsx'
import ProductCard from '../component/ProductCard.jsx'

const categories = Array.from(new Set(products.map((product) => product.category)))

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')

  const filteredProducts = useMemo(() => {
    const list = selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory)

    if (sortOrder === 'price-low') {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortOrder === 'price-high') {
      return [...list].sort((a, b) => b.price - a.price)
    }
    return list
  }, [selectedCategory, sortOrder])

  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Shop</p>
        <h1 className="text-4xl font-semibold text-black sm:text-5xl">Tailored silhouettes for every moment.</h1>
        <p className="max-w-2xl text-base leading-8 text-gray-600">
          Refined essentials, clean lines and subtle details. Discover modern wardrobe staples designed to carry you through every season.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <FiltersSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />

        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gray-500">{filteredProducts.length} items</p>
              <h2 className="text-2xl font-semibold text-black">Clean pieces. Elevated styling.</h2>
            </div>
            <p className="text-sm text-gray-600">Browse by category and choose your perfect edit.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
