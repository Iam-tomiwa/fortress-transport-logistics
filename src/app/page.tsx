"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Solution from "@/components/Solution";
import Impact from "@/components/Impact";
import Vision from "@/components/Vision";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Add scroll reveal intersection observer
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" // triggers slightly before entering viewport fully
      }
    );

    revealElements.forEach((el) => {
      // Add the initial transition base class
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-fortress-black selection:bg-fortress-gold selection:text-fortress-black">
      {/* Sticky Navigation */}
      <Header />

      <main className="flex-grow">
        {/* Hero Banner (Always visible initially, no scroll delay) */}
        <Hero />

        {/* Stats & About Info */}
        <div className="reveal-on-scroll">
          <Stats />
        </div>

        {/* CNG & Electric Solutions */}
        <div className="reveal-on-scroll">
          <Solution />
        </div>

        {/* Three Pillars of Impact */}
        <div className="reveal-on-scroll">
          <Impact />
        </div>

        {/* Scale & Growth Roadmap */}
        <div className="reveal-on-scroll">
          <Vision />
        </div>

        {/* Driver Application / Commuter Form */}
        <div className="reveal-on-scroll">
          <Contact />
        </div>
      </main>

      {/* Footer info & links */}
      <Footer />
    </div>
  );
}
