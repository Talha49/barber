export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image Wrapper */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_barber_fade_1774869083190.png"
          alt="Premium Barber Shop in Scotland"
          className="w-full h-full object-cover object-center scale-105 animate-[slowZoom_20s_ease-in-out_infinite_alternate]"
        />
        {/* Dark/Warm Gradient Overlay for moody effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/70 to-zinc-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto mt-20">
        <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-sm sm:text-base mb-4 block opacity-0 animate-[fadeInUp_1s_ease-out_0.5s_forwards]">
          Established in Scotland
        </span>
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[1.1] opacity-0 animate-[fadeInUp_1s_ease-out_0.7s_forwards]">
          PRECISION GROOMING.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
            TIMELESS STYLE.
          </span>
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-zinc-300 max-w-2xl mx-auto font-light mb-12 opacity-0 animate-[fadeInUp_1s_ease-out_0.9s_forwards]">
          Experience traditional hot towel shaves and modern precision skin fades
          in an atmosphere built for the modern gentleman.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0 animate-[fadeInUp_1s_ease-out_1.1s_forwards]">
          <a
            href="#contact"
            className="w-full sm:w-auto px-10 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold tracking-widest uppercase rounded-sm transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(217,119,6,0.4)]"
          >
            Book Appointment
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto px-10 py-4 bg-transparent border border-zinc-500 hover:border-amber-500 hover:text-amber-400 text-zinc-300 font-bold tracking-widest uppercase rounded-sm transition-all duration-300"
          >
            View Services
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <a href="#services" className="text-zinc-500 hover:text-amber-500 transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
