export default function Vision() {
  const steps = [
    {
      title: "Rooted in Ogun State",
      focus: "FOCUSED ON IMPACT",
      desc: "Our journey begins by perfecting local routes, establishing clean fueling nodes, and creating a stable livelihood for local drivers across key transport nodes in Ogun state.",
      active: true
    },
    {
      title: "Expanding Across Nigeria",
      focus: "TRANSFORMING MOBILITY",
      desc: "Scaling operations into neighboring states and linking Nigeria's major industrial corridors with efficient, CNG and electric cargo/passenger transport routes.",
      active: false
    },
    {
      title: "Built for the World",
      focus: "GLOBAL BRAND IN THE MAKING",
      desc: "Exporting a proven, scalable model of eco-mobility to other emerging markets globally, establishing Fortress as a leader in international sustainable logistics.",
      active: false
    }
  ];

  return (
    <section id="vision" className="relative bg-fortress-black py-24 overflow-hidden bg-grid-pattern">
      <div className="absolute top-12 left-12 w-[300px] h-[300px] bg-fortress-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Vision Statement */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold tracking-[0.25em] text-fortress-gold uppercase mb-3">
              Future Trajectory
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              OUR VISION FOR SUSTAINABLE TRAVEL
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We look ahead to a future where clean public transport is not a premium luxury, but a basic standard accessible to all residents. Fortress is designed to lead this change, starting from Ogun state.
            </p>

            {/* Quote / Highlight */}
            <div className="p-6 border-l-2 border-fortress-gold bg-fortress-dark text-white font-black tracking-wider text-lg">
              &ldquo;BUILT TO SCALE.<br /> MADE TO LEAD.&rdquo;
            </div>
          </div>

          {/* Right Column: Roadmap Timeline */}
          <div className="lg:col-span-7 space-y-8 relative">
            
            {/* Center line (only desktop/tablet) */}
            <div className="absolute left-[29px] top-6 bottom-6 w-[2px] bg-fortress-border pointer-events-none hidden sm:block" />

            {steps.map((step, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-start sm:space-x-8 group">
                {/* Node icon/dot */}
                <div className={`flex-shrink-0 w-14 h-14 rounded-full border flex items-center justify-center relative z-10 transition-all duration-300 ${
                  step.active 
                    ? "bg-fortress-gold border-fortress-gold-light text-fortress-black shadow-[0_0_15px_rgba(197,160,89,0.3)]" 
                    : "bg-fortress-dark border-fortress-border text-fortress-gold group-hover:border-fortress-gold/60"
                }`}>
                  <span className="font-extrabold text-sm">0{index + 1}</span>
                </div>

                {/* Content card */}
                <div className="mt-4 sm:mt-0 glass-panel-gold p-6 rounded-sm flex-1 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="text-lg font-bold text-white uppercase group-hover:text-fortress-gold transition-colors">
                      {step.title}
                    </h4>
                    <span className="text-[9px] font-extrabold tracking-wider text-fortress-gold-light border border-fortress-gold/25 px-2 py-0.5 rounded bg-fortress-black mt-1 sm:mt-0">
                      {step.focus}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
