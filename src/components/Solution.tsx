import { useState } from "react";

export default function Solution() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const solutions = [
    {
      title: "CLEANER ENERGY",
      subtitle: "Powered by Compressed Natural Gas (CNG) & Electricity",
      description: "We are pioneering a new era of public transport systems powered exclusively by clean energy sources. By deploying electric and CNG-fueled vehicles, we actively decrease carbon output, reduce urban noise pollution, and contribute to healthier air quality for Ogun state residents.",
      bullets: [
        "Zero tailpipe emissions on EV models",
        "Significantly lower operating costs than petrol/diesel",
        "Aligned with the national energy transition mandate"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path>
        </svg>
      )
    },
    {
      title: "COMFORT YOU DESERVE",
      subtitle: "Designed for a Superior Commuter Experience",
      description: "Commuting shouldn't be stressful. Fortress vehicles feature clean, climate-controlled interiors with ergonomically designed seating. Our modern cabins ensure that whether you are traveling short distances or cross-town, your ride is comfortable, safe, and restful.",
      bullets: [
        "Climate-controlled, clean interiors",
        "Spacious seating arrangements",
        "USB charging ports & onboard amenities"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      )
    },
    {
      title: "SMART & EFFICIENT",
      subtitle: "High-Efficiency Logistics & Reliable Service",
      description: "Using intelligent route mapping and real-time scheduling, we optimize travel times and ensure dependable dispatch schedules. Our logistics model minimizes wait times for commuters and guarantees maximum operational efficiency for fleet managers and drivers.",
      bullets: [
        "Real-time fleet tracking & status alerts",
        "Optimized scheduling to minimize delays",
        "Data-driven routing for peak commuter hours"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
      )
    }
  ];

  return (
    <section id="solutions" className="relative bg-fortress-black py-24 overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-fortress-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <h2 className="text-xs font-bold tracking-[0.25em] text-fortress-gold uppercase mb-3">
              Designed For Sustainability
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              OUR INTEGRATED SOLUTIONS
            </h3>
            <p className="mt-4 text-gray-400 font-medium max-w-xl">
              Fortress bridges the gap between modern comfort and ecological conservation, introducing cutting-edge logistics frameworks directly to local hubs.
            </p>
          </div>
          <div className="lg:col-span-4 mt-6 lg:mt-0 flex lg:justify-end">
            <span className="text-xs font-semibold text-gray-400 border border-fortress-border rounded px-4 py-2 bg-fortress-dark">
              Clean Energy Standards
            </span>
          </div>
        </div>

        {/* Desktop Interactive Layout (Tabbed showcase) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8 items-stretch">
          {/* Tabs Menu */}
          <div className="col-span-4 flex flex-col space-y-4">
            {solutions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`p-6 rounded-sm text-left border transition-all duration-300 ${
                  activeTab === idx
                    ? "bg-fortress-dark border-fortress-gold shadow-[0_4px_20px_rgba(197,160,89,0.08)]"
                    : "bg-transparent border-fortress-border hover:border-fortress-gold/50"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2.5 rounded-sm transition-all duration-300 ${
                    activeTab === idx ? "bg-fortress-gold text-fortress-black" : "bg-fortress-dark text-fortress-gold"
                  }`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-wider text-white uppercase">{item.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 font-semibold">Active Module</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Details Panel */}
          <div className="col-span-8 glass-panel-gold p-10 rounded-sm relative flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-fortress-gold/5 blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <span className="text-xs font-bold text-fortress-gold tracking-widest uppercase">Solution Overview</span>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white">{solutions[activeTab].title}</h3>
                <h4 className="text-base font-semibold text-fortress-gold-light">{solutions[activeTab].subtitle}</h4>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">
                {solutions[activeTab].description}
              </p>

              {/* Bullets */}
              <ul className="space-y-3 pt-2">
                {solutions[activeTab].bullets.map((bullet, index) => (
                  <li key={index} className="flex items-center space-x-3 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-fortress-gold rounded-full" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-fortress-border flex items-center justify-between">
              <span className="text-xs text-gray-500 font-semibold uppercase">Powered exclusively by CNG & Electricity</span>
              <a href="#join" className="text-xs font-bold text-fortress-gold hover:text-white transition-colors flex items-center space-x-1">
                <span>Register Interest</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Accordion/Grid Layout */}
        <div className="lg:hidden space-y-6">
          {solutions.map((item, idx) => (
            <div key={idx} className="glass-panel-gold p-6 rounded-sm space-y-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-fortress-gold/10 border border-fortress-gold/30 rounded-sm text-fortress-gold">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-base font-bold tracking-wider text-white uppercase">{item.title}</h4>
                  <p className="text-xs text-fortress-gold-light font-semibold">{item.subtitle}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
              <ul className="space-y-2 pt-2">
                {item.bullets.map((bullet, index) => (
                  <li key={index} className="flex items-center space-x-3 text-xs text-gray-300">
                    <span className="w-1 h-1 bg-fortress-gold rounded-full" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
