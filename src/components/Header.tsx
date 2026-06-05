"use client";

import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-fortress-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-fortress-gold/30 p-0.5 bg-fortress-black flex items-center justify-center transition-all duration-300 group-hover:border-fortress-gold">
              <Image
                src="/logo.png"
                alt="Fortress Logo"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-wider text-white transition-colors duration-300 group-hover:text-fortress-gold">
                FORTRESS
              </span>
              <span className="text-[9px] tracking-[0.2em] text-fortress-gold font-semibold uppercase leading-none">
                Transport & Logistics
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-fortress-gold transition-colors duration-200">
              Home
            </a>
            <a href="#about" className="text-sm font-medium text-gray-300 hover:text-fortress-gold transition-colors duration-200">
              About
            </a>
            <a href="#solutions" className="text-sm font-medium text-gray-300 hover:text-fortress-gold transition-colors duration-200">
              Solutions
            </a>
            <a href="#impact" className="text-sm font-medium text-gray-300 hover:text-fortress-gold transition-colors duration-200">
              Impact
            </a>
            <a href="#vision" className="text-sm font-medium text-gray-300 hover:text-fortress-gold transition-colors duration-200">
              Vision
            </a>
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:block">
            <a
              href="#join"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm border border-fortress-gold bg-transparent text-sm font-semibold text-fortress-gold-light hover:bg-fortress-gold hover:text-fortress-black transition-all duration-300 hover:shadow-[0_0_15px_rgba(197,160,89,0.3)]"
            >
              Join the Movement
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-fortress-gold hover:bg-fortress-dark focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? "block" : "hidden"} md:hidden bg-fortress-black/95 border-b border-fortress-border`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-fortress-gold hover:bg-fortress-dark transition-all duration-200"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-fortress-gold hover:bg-fortress-dark transition-all duration-200"
          >
            About
          </a>
          <a
            href="#solutions"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-fortress-gold hover:bg-fortress-dark transition-all duration-200"
          >
            Solutions
          </a>
          <a
            href="#impact"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-fortress-gold hover:bg-fortress-dark transition-all duration-200"
          >
            Impact
          </a>
          <a
            href="#vision"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-300 hover:text-fortress-gold hover:bg-fortress-dark transition-all duration-200"
          >
            Vision
          </a>
          <div className="pt-4 pb-2 px-3">
            <a
              href="#join"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2.5 rounded-sm border border-fortress-gold bg-transparent font-semibold text-fortress-gold-light hover:bg-fortress-gold hover:text-fortress-black transition-all duration-300"
            >
              Join the Movement
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
