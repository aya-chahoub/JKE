export default function FiltersSidebar({ categories, selectedCategory, onCategoryChange, sortOrder, onSortChange }) {
  return (
    <aside className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
      <div className="space-y-6">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">Filter</h2>
          <p className="mt-2 text-sm text-gray-600">Discover refined pieces by category and price.</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">Category</p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className={`block w-full rounded-2xl px-4 py-3 text-left text-sm transition ${selectedCategory === 'All' ? 'bg-black text-white' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`block w-full rounded-2xl px-4 py-3 text-left text-sm transition ${selectedCategory === category ? 'bg-black text-white' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">Sort</p>
          <select
            value={sortOrder}
            onChange={(event) => onSortChange(event.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-black"
          >
            <option value="newest">Newest arrivals</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
    </aside>
  )
}
