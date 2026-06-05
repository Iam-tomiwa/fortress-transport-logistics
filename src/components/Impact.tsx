export default function Impact() {
  const pillars = [
    {
      title: "ENVIRONMENTAL STEWARDSHIP",
      subtitle: "Protecting the Planet",
      desc: "Our Compressed Natural Gas (CNG) and Electric Vehicle (EV) fleets reduce urban air pollution and GHG emissions, transforming the environment for future generations. We are committed to leaving a clean ecological legacy.",
      icon: (
        <svg className="w-6 h-6 text-fortress-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path>
        </svg>
      )
    },
    {
      title: "COMMUTER COMFORT & AFFORDABILITY",
      subtitle: "Empowering Commuters",
      desc: "Sustainability should be for everyone. We keep transit affordable while delivering comfort, safety, and reliability. Premium travel should not carry a luxury price tag—making transit inclusive and dignified.",
      icon: (
        <svg className="w-6 h-6 text-fortress-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 8V8m-6 6h12"></path>
        </svg>
      )
    },
    {
      title: "ECONOMIC EMPOWERMENT",
      subtitle: "Supporting Livelihoods",
      desc: "We create jobs and empower drivers within a modern, respectful, and well-managed work environment. By providing fair compensation, safety training, and stable hours, we build prosperous futures for local transit workers.",
      icon: (
        <svg className="w-6 h-6 text-fortress-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
      )
    }
  ];

  return (
    <section id="impact" className="relative bg-fortress-dark py-24 border-y border-fortress-border overflow-hidden">
      {/* Background glow highlights */}
      <div className="absolute top-0 right-10 w-[300px] h-[300px] bg-fortress-gold/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-fortress-gold/5 blur-[80px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-[0.25em] text-fortress-gold uppercase mb-3">
            Creating Lasting Value
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            OUR THREE PILLARS OF IMPACT
          </h3>
          <div className="mt-4 h-1 w-20 bg-gold-gradient mx-auto rounded-full" />
        </div>

        {/* Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx} 
              className="p-8 border border-fortress-border bg-fortress-black/60 rounded-sm hover:border-fortress-gold/30 hover:bg-fortress-black transition-all duration-300 relative flex flex-col justify-between group"
            >
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-transparent group-hover:bg-gold-gradient transition-all duration-300" />
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 bg-fortress-dark border border-fortress-border rounded-sm">
                    {pillar.icon}
                  </div>
                  <span className="text-[10px] tracking-widest text-gray-500 font-bold uppercase">
                    Pillar 0{idx + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white tracking-wide uppercase group-hover:text-fortress-gold-light transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs font-semibold text-fortress-gold">{pillar.subtitle}</p>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed font-medium">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Highlighted Quote Box */}
        <div className="glass-panel-gold p-8 sm:p-10 rounded-sm relative max-w-4xl mx-auto overflow-hidden">
          <div className="absolute -top-12 -left-12 text-fortress-gold/5 font-serif text-[180px] leading-none pointer-events-none select-none">
            &ldquo;
          </div>
          <div className="absolute -bottom-16 -right-8 text-fortress-gold/5 font-serif text-[180px] leading-none pointer-events-none select-none">
            &rdquo;
          </div>
          
          <div className="relative z-10 text-center space-y-4">
            <p className="text-xl sm:text-2xl font-extrabold text-white leading-relaxed italic tracking-wide">
              &ldquo;Empowering people. Protecting the planet.<br className="hidden sm:inline" /> Driving progress together.&rdquo;
            </p>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] font-bold text-fortress-gold">
              Fortress Mission Statement
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
