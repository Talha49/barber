export default function Team() {
  const teamMembers = [
    {
      name: "Marcus Reid",
      role: "Head Waiter / Master Barber",
      bio: "Over 15 years cutting in Edinburgh. Marcus specializes in traditional scissor-over-comb techniques and luxury hot towel treatments.",
      image: "/images/barber_portrait_1_1774869131616.png",
    },
    {
      name: "Danny Evans",
      role: "Senior Barber / Fade Specialist",
      bio: "The king of skin fades in Scotland. Danny brings modern precision fading from his extensive background in urban street styles.",
      image: "/images/barber_portrait_1_1774869131616.png",
    },
  ];

  return (
    <section id="team" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-amber-700 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            The Masters
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter uppercase">
            Meet Our Team
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-12 pt-4 px-4 -mx-4 md:mx-0 md:grid md:grid-cols-2 md:gap-16 sm:px-12 md:px-24 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {teamMembers.map((member, index) => (
            <div key={index} className="snap-center shrink-0 w-[85vw] sm:w-[50vw] md:w-auto group flex flex-col items-center">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl shadow-zinc-200 border-4 border-white mb-8 group-hover:border-amber-500 transition-colors duration-500 relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="text-center px-6">
                <h3 className="text-3xl font-black text-zinc-900 tracking-tight mb-2">
                  {member.name}
                </h3>
                <h4 className="text-amber-600 font-semibold tracking-wider uppercase text-sm mb-6">
                  {member.role}
                </h4>
                <p className="text-zinc-600 font-medium leading-relaxed mb-8 max-w-sm mx-auto">
                  {member.bio}
                </p>
                <a
                  href="#booking"
                  className="inline-block text-sm text-zinc-900 hover:text-amber-600 font-bold tracking-widest uppercase transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1"
                >
                  Book with {member.name.split(" ")[0]} &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
