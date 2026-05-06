export default function CollectionBanner() {
  return (
    <section id="new" className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#E8CFC1] via-[#D4AF37]/30 to-[#FFFFFF] px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-black/70">Summer collection</p>
          <h2 className="max-w-xl text-4xl font-semibold text-black sm:text-5xl">
            Fresh silhouettes and rich hues for your warm-weather wardrobe.
          </h2>
          <p className="max-w-xl text-base leading-8 text-gray-700">
            Discover our new curated summer assortment with lightweight fabrics, elegant tailoring, and elevated essentials.
          </p>
          <a href="#shop" className="inline-flex rounded-2xl bg-black px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-gray-800">
            Explore Collection
          </a>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-xl">
          <img
            src="https://i.pinimg.com/1200x/15/4f/a5/154fa541587cdab59bbe15a3184b7372.jpg"
            alt="Summer collection banner"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
