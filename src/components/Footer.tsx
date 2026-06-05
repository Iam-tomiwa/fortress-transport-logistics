import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-fortress-black border-t border-fortress-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <a href="#" className="flex items-center space-x-3 group">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-fortress-gold/30 p-0.5 bg-fortress-black flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Fortress Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-wider text-white">
                  FORTRESS
                </span>
                <span className="text-[8px] tracking-[0.2em] text-fortress-gold font-semibold uppercase leading-none">
                  Transport & Logistics
                </span>
              </div>
            </a>
            <p className="text-gray-400 text-xs max-w-sm leading-relaxed">
              Providing scalable, sustainable, and comfortable modern transport
              and logistics solutions across Ogun State, Nigeria. Empowering
              communities, safeguarding the environment.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-widest text-fortress-gold uppercase">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  className="hover:text-white transition-colors"
                >
                  Solutions
                </a>
              </li>
              <li>
                <a
                  href="#impact"
                  className="hover:text-white transition-colors"
                >
                  Our Impact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-widest text-fortress-gold uppercase">
              Hub Location
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-start space-x-2">
                <svg
                  className="w-4 h-4 text-fortress-gold mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  ></path>
                </svg>
                <span>Abeokuta, Ogun State, Nigeria</span>
              </li>
              <li className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4 text-fortress-gold"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  ></path>
                </svg>
                <span>info@fortress-transport.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-fortress-border text-center sm:flex sm:justify-between sm:items-center">
          <p className="text-[10px] text-gray-500 font-semibold uppercase">
            &copy; {new Date().getFullYear()} FORTRESS TRANSPORT AND LOGISTICS
            LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex justify-center space-x-4 mt-4 sm:mt-0 text-[10px] text-gray-500 font-semibold uppercase">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span>&bull;</span>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
