export default function Gallery() {
  const images = [
    { src: "/images/gallery_cut_1_1774869097807.png", alt: "Skin Fade Close Up" },
    { src: "/images/gallery_beard_1_1774869114603.png", alt: "Beard Sculpting" },
    { src: "/images/hero_barber_fade_1774869083190.png", alt: "Barber Cutting Hair" },
  ];

  return (
    <section id="gallery" className="bg-zinc-950 py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            The Lookbook
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase">
            Our Portfolio
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 pt-4 px-4 -mx-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="snap-center shrink-0 w-[80vw] sm:w-[60vw] md:w-auto relative aspect-[4/5] overflow-hidden rounded-xl group cursor-pointer shadow-2xl md:shadow-none"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-6">
                <p className="text-white font-bold tracking-widest uppercase shadow-sm">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
