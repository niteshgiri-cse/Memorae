import React, { useState, useEffect } from "react";
import "./Home.css";

import { Navbar } from "../../components/Navbar";
import SocialMedia from "./HeroSection/SocialMedia";
import FloatingCard from "./HeroSection/FloatingCard";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 overflow-hidden relative">
      
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-red-500 via-pink-600 to-red-600 text-white text-center py-3 px-4 relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold">BF20</span>
          <span className="font-semibold">20% OFF Black Friday — Valid until 11/30!</span>
        </div>
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative max-w-8xl mx-auto px-4 md:px-6 py-16 md:py-24 flex flex-col items-center w-full min-h-screen">
        
        <div
          className={`flex items-center justify-center gap-2 mb-8 text-sm transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <div className="flex text-yellow-400 text-lg">⭐⭐⭐⭐⭐</div>
          <span className="text-white font-semibold">4.8 | 60k+ users worldwide</span>
        </div>

        <h1
          className={`text-center text-white font-extrabold mb-10 leading-tight transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ fontSize: "clamp(2.2rem, 6vw, 4.5rem)" }}
        >
          You are not designed<br />
          to remember everything.<br />
          <span className="bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            Memorae is.
          </span>
        </h1>

        <div
          className={`flex justify-center mb-14 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Try for Free →
          </button>
        </div>

        <FloatingCard />
      </section>

      <SocialMedia />
    </div>
  );
}
