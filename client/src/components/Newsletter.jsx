export default function Newsletter() {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-md lg:p-12">
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Stay in the loop</p>
          <h2 className="mt-3 text-3xl font-semibold text-black sm:text-4xl">Be first to receive new drops.</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
            Join our newsletter for exclusive access to new collections, restocks, and styling notes.
          </p>
        </div>
        <form className="flex flex-col gap-4 sm:flex-row">
          <label className="sr-only" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm text-gray-800 outline-none transition focus:border-black"
          />
          <button className="inline-flex items-center justify-center rounded-2xl bg-[#D4AF37] px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-black transition hover:bg-[#b99631]">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}
