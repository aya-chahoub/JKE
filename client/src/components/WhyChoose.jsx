import { reasons } from '../data/landingData.js'

export default function WhyChoose() {
  return (
    <section className="space-y-10">
      <div className="space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Why choose us</p>
        <h2 className="text-4xl font-semibold text-black sm:text-5xl">Effortless luxury designed with purpose.</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <article key={reason.title} className="space-y-5 rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className={`inline-flex h-14 w-14 items-center justify-center rounded-3xl ${reason.color}`}>
              <span className="text-2xl">✓</span>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-black">{reason.title}</h3>
              <p className="text-sm leading-7 text-gray-600">{reason.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
