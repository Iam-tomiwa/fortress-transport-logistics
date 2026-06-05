import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-fortress-black pt-24 pb-20 lg:pt-32 lg:pb-28 bg-grid-pattern">
      {/* Absolute background glow circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-fortress-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-12 right-10 w-[300px] h-[300px] rounded-full bg-fortress-gold/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 lg:col-span-7">
            {/* Location Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-fortress-dark border border-fortress-gold/20 text-xs font-semibold text-fortress-gold-light tracking-wide">
              <svg
                className="w-4 h-4 text-fortress-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                ></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
              </svg>
              <span>Pioneering in Ogun State, Nigeria</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              DRIVING A{" "}
              <span className="text-gold-gradient block sm:inline">
                GREENER FUTURE.
              </span>{" "}
              <br />
              MOVING COMMUNITIES <span className="text-white">FORWARD.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-gray-400 font-medium max-w-xl leading-relaxed">
              Scalable, sustainable, and comfortable modern transportation
              solutions designed for the residents of Ogun State and beyond.
            </p>

            {/* Highlight Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-fortress-gold/10 border border-fortress-gold/30 flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-fortress-gold"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                </span>
                <span className="text-sm font-medium">
                  Eco-friendly Fleet (CNG & EV)
                </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-fortress-gold/10 border border-fortress-gold/30 flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-fortress-gold"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                </span>
                <span className="text-sm font-medium">
                  Affordable Commuting Rates
                </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-fortress-gold/10 border border-fortress-gold/30 flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-fortress-gold"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                </span>
                <span className="text-sm font-medium">
                  Commuter Safety & Comfort
                </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-fortress-gold/10 border border-fortress-gold/30 flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-fortress-gold"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                </span>
                <span className="text-sm font-medium">
                  Employment for Local Drivers
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#join"
                className="inline-flex items-center justify-center px-8 py-4 rounded-sm bg-gold-gradient text-base font-bold text-fortress-black hover:brightness-110 transition-all duration-300 shadow-[0_4px_20px_rgba(197,160,89,0.25)] hover:shadow-[0_4px_25px_rgba(197,160,89,0.4)]"
              >
                Apply as a Driver
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center px-8 py-4 rounded-sm border border-fortress-border bg-fortress-dark text-base font-bold text-white hover:border-fortress-gold hover:text-fortress-gold-light transition-all duration-300"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Graphic / Image representation */}
          <div className="mt-16 lg:mt-0 lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-lg overflow-hidden border border-fortress-gold/20 p-2 bg-fortress-dark shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              {/* Highlight corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-fortress-gold" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-fortress-gold" />

              <div className="relative w-full h-full rounded overflow-hidden">
                <Image
                  src="/hero.png"
                  alt="Fortress Fleet Presentation"
                  fill
                  sizes="(max-w-7xl) 100vw, 420px"
                  priority
                  className="object-cover brightness-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fortress-black via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-4 left-4 right-4 p-4 glass-panel rounded border border-fortress-border text-center">
                  <p className="text-xs uppercase tracking-wider text-fortress-gold font-bold mb-1">
                    Eco-friendly Public Mobility
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Fortress Compressed Natural Gas (CNG) & Electric Fleet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
