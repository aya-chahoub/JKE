export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      <img
        src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80"
        alt="Fashion hero"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0" />
      <div className="relative flex h-full w-full flex-col justify-center px-6 py-20 lg:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl space-y-8">
            <span className="inline-flex rounded-full bg-[#E8CFC1]/20 px-4 py-2 text-sm uppercase tracking-[0.35em] text-[#E8CFC1]">
              New season edit
            </span>
            <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Discover your style in a new, elevated light.
            </h1>
            <p className="max-w-2xl text-lg text-gray-200 sm:text-xl">
              Minimal silhouettes, premium fabrics, and thoughtful details designed to make every outfit feel effortlessly luxurious.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#shop" className="inline-flex rounded-2xl bg-[#E8CFC1] px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-black transition hover:bg-[#dfc5b4]">
                Shop Now
              </a>
              <a href="#new" className="inline-flex rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-white/20">
                Explore new
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
