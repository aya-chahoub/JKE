import { testimonials } from '../data/landingData.js'

export default function Testimonials() {
  return (
    <section className="space-y-12">
      <div className="space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Testimonials</p>
        <h2 className="text-4xl font-semibold text-black sm:text-5xl">Loved by fashion insiders.</h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article 
            key={testimonial.id} 
            className="group relative rounded-[2rem] bg-[#E8CFC1]/10 p-10 transition duration-500 hover:bg-[#E8CFC1]/20 hover:shadow-2xl hover:shadow-[#E8CFC1]/20"
          >
            <div className="absolute -top-4 -left-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-white shadow-lg shadow-[#D4AF37]/20">
              <span className="text-xl font-serif">“</span>
            </div>
            
            <p className="relative z-10 text-lg italic leading-relaxed text-gray-700">
              {testimonial.quote}
            </p>
            
            <div className="mt-8 flex items-center gap-4 border-t border-black/5 pt-8">
              <div className="h-12 w-12 rounded-full bg-[#D4AF37]/10 p-1">
                <div className="h-full w-full rounded-full bg-[#D4AF37]/20" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-black">{testimonial.name}</p>
                <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37]">Verified Insider</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
