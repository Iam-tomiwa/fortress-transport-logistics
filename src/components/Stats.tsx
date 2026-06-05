export default function Stats() {
  return (
    <section id="about" className="relative bg-fortress-dark py-24 border-y border-fortress-border overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full bg-fortress-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-[0.25em] text-fortress-gold uppercase mb-3">
            The Reality & The Vision
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            THE NEED IS REAL.<br className="sm:hidden" /> THE IMPACT IS MEASURABLE.
          </h3>
          <div className="mt-4 h-1 w-20 bg-gold-gradient mx-auto rounded-full" />
          <p className="mt-6 text-gray-400 font-medium">
            Fortress is a forward-thinking transport and logistics enterprise revolutionizing public mobility. 
            We deliver eco-friendly, comfortable, and highly reliable transportation powered by Compressed Natural Gas (CNG) and Electricity—empowering communities, uplifting drivers, and protecting our environment.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Stat 1: GHG */}
          <div className="glass-panel-gold p-8 rounded-sm relative flex flex-col justify-between transition-all duration-300 group">
            <div className="space-y-6">
              {/* Icon & Label */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-fortress-gold/10 border border-fortress-gold/30 rounded-sm text-fortress-gold group-hover:bg-fortress-gold group-hover:text-fortress-black transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m-4-3h9M10.5 8a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
                  </svg>
                </div>
                <span className="text-[10px] tracking-widest text-gray-500 uppercase font-semibold">Emission Impact</span>
              </div>

              {/* Number */}
              <div className="space-y-2">
                <h4 className="text-4xl sm:text-5xl font-black text-white group-hover:text-fortress-gold-light transition-colors">
                  15% – 24%
                </h4>
                <p className="text-sm font-semibold text-fortress-gold-light uppercase tracking-wider">
                  Of Nigeria&apos;s Total GHG Emissions
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                Come directly from the transport sector. Road transport makes up the vast majority. Tackling this is essential for a sustainable future.
              </p>
            </div>
            
            <div className="border-t border-fortress-border pt-4 mt-6">
              <span className="text-[10px] text-gray-500 font-semibold uppercase">Source: National Data</span>
            </div>
          </div>

          {/* Stat 2: Reduction */}
          <div className="glass-panel-gold p-8 rounded-sm relative flex flex-col justify-between transition-all duration-300 group">
            <div className="space-y-6">
              {/* Icon & Label */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-fortress-gold/10 border border-fortress-gold/30 rounded-sm text-fortress-gold group-hover:bg-fortress-gold group-hover:text-fortress-black transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <span className="text-[10px] tracking-widest text-gray-500 uppercase font-semibold">Clean Fleet Benefit</span>
              </div>

              {/* Number */}
              <div className="space-y-2">
                <h4 className="text-4xl sm:text-5xl font-black text-white group-hover:text-fortress-gold-light transition-colors">
                  97% Decrease
                </h4>
                <p className="text-sm font-semibold text-fortress-gold-light uppercase tracking-wider">
                  Emissions Cut per Vehicle
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                In emissions when electric vehicles and CNG fleets are integrated within the public transport segments of modern cities.
              </p>
            </div>

            <div className="border-t border-fortress-border pt-4 mt-6">
              <span className="text-[10px] text-gray-500 font-semibold uppercase">Source: Energy Transition Plan</span>
            </div>
          </div>

          {/* Stat 3: Millions */}
          <div className="glass-panel-gold p-8 rounded-sm relative flex flex-col justify-between transition-all duration-300 group">
            <div className="space-y-6">
              {/* Icon & Label */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-fortress-gold/10 border border-fortress-gold/30 rounded-sm text-fortress-gold group-hover:bg-fortress-gold group-hover:text-fortress-black transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <span className="text-[10px] tracking-widest text-gray-500 uppercase font-semibold">Human Centered</span>
              </div>

              {/* Number */}
              <div className="space-y-2">
                <h4 className="text-4xl sm:text-5xl font-black text-white group-hover:text-fortress-gold-light transition-colors">
                  MILLIONS
                </h4>
                <p className="text-sm font-semibold text-fortress-gold-light uppercase tracking-wider">
                  Of Commuters & Drivers
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                Deserve a better, cleaner, and more comfortable commuting experience. Fortress acts as the shield and catalyst to fulfill this promise.
              </p>
            </div>

            <div className="border-t border-fortress-border pt-4 mt-6">
              <span className="text-[10px] text-gray-500 font-semibold uppercase">Focus: Eco-Mobility for All</span>
            </div>
          </div>

        </div>

        {/* Pillars Summary Bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { label: "SUSTAINABLE FLEET", desc: "CNG & EV-focused" },
            { label: "COMMUNITY FOCUSED", desc: "Empowering locals" },
            { label: "SAFE & RELIABLE", desc: "Highest standards" },
            { label: "BUILT FOR GROWTH", desc: "Scalable logistics" }
          ].map((item, index) => (
            <div key={index} className="p-4 rounded-sm border border-fortress-border bg-fortress-black">
              <p className="text-[11px] font-bold tracking-wider text-fortress-gold uppercase">{item.label}</p>
              <p className="text-xs text-gray-400 mt-1 font-semibold">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
