import React from "react";
import Image from "next/image";
import heroImg from "./assests/images/hero-banner.jpg";

const Hero = () => {
  return (
    <section className=" h-screen w-full flex items-center overflow-hidden px-6 sm:px-10 lg:px-12">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg}
          alt="Mountain Sunset Landscape"
          fill
          priority
          className="object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-0">
        <div className="max-w-2xl animate-fade-in-up flex flex-col items-center text-center md:items-start md:text-left">
          {/* Airplane Icon */}
          <div className="mb-6 inline-flex items-center justify-center p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
            >
              <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-1.1.1-1.5.5l-.3.3c-.4.4-.5 1-.1 1.4l6.9 4.4-4.7 4.7-2.8-.2c-.5 0-1 .2-1.3.6l-.3.3c-.4.4-.3 1.1.2 1.4l1.4 1 1 1.4c.3.5 1 .6 1.4.2l.3-.3c.4-.3.6-.8.6-1.3l-.2-2.8 4.7-4.7 4.4 6.9c.4.4 1 .3 1.4-.1l.3-.3c.4-.4.6-1 .5-1.5z" />
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Travel without <br />
            <span className="text-white/90">limits</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-200 mb-10 max-w-lg leading-relaxed font-medium">
            Discover hidden gems and experience <br /> luxury like never before.
          </p>

          <div className="flex flex-row justify-center md:justify-start gap-4">
            <button className="px-8 py-4 bg-[#7c3aed] text-white font-bold rounded-xl hover:bg-[#6d28d9] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-purple-500/25">
              Choose your tour
            </button>
          </div>
        </div>
      </div>

      {/* Static Visual Element */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/50 text-xs font-medium uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
