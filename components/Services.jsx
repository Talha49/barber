export default function Services() {
  const services = [
    {
      title: "The Classic Cut",
      description: "A tailored haircut finished with a hot towel neck shave and styling.",
      price: "£25",
    },
    {
      title: "Skin Fade",
      description: "Precision zero fade using clippers and foil shavers. Sharp and clean.",
      price: "£28",
    },
    {
      title: "Beard Sculpting",
      description: "Trimming, shaping, line-up, finished with hot towel and premium beard oil.",
      price: "£15",
    },
    {
      title: "The Full Works",
      description: "Classic Cut or Skin Fade combined with full Beard Sculpting and hot towel treatment.",
      price: "£40",
    },
    {
      title: "Buzz Cut",
      description: "One grade all over, lined up sharp, finished with a hot towel.",
      price: "£15",
    },
    {
      title: "Student Cut (Mon-Wed)",
      description: "Discounted rates for students with valid ID on selected days.",
      price: "£20",
    },
  ];

  return (
    <section id="services" className="py-24 bg-stone-50 relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-amber-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-amber-700 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            Our Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter uppercase">
            Services & Pricing
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:gap-x-16 gap-y-12 gap-x-6 pb-8 pt-4 px-4 -mx-4 md:mx-auto md:px-0 max-w-5xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {services.map((service, index) => (
            <div
              key={index}
              className="snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-auto group flex flex-col justify-between p-8 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:shadow-sm hover:shadow-xl hover:-translate-y-1 border border-zinc-100 transition-all duration-300"
            >
              <div className="flex justify-between items-baseline mb-4 border-b border-zinc-100 pb-4 group-hover:border-amber-200 transition-colors">
                <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">
                  {service.title}
                </h3>
                <span className="text-2xl font-black text-amber-600">
                  {service.price}
                </span>
              </div>
              <p className="text-zinc-600 font-medium leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-zinc-500 font-medium mb-8">
            Complimentary whiskey, craft beer, or artisan coffee with every service.
          </p>
          <a
            href="#booking"
            className="inline-block px-12 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-bold tracking-widest uppercase rounded shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            Book Your Chair
          </a>
        </div>
      </div>
    </section>
  );
}
