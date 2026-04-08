"use client";

import React from "react";
import Image from "next/image";
import aboutBanner from "@/components/assests/images/about-hero-new.png";
import legacyStory from "@/components/assests/images/about-legacy-story.jpg";

export default function AboutPage() {
  const values = [
    {
      title: "Radical Excellence",
      description: "We don't settle for 'good'. Every itinerary is a masterpiece of logistics and luxury.",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      title: "Limitless Discovery",
      description: "Our scouts are constantly traversing the globe to find the destinations others miss.",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>
      ),
    },
    {
      title: "Unwavering Integrity",
      description: "Transparent pricing and ethical partnerships are the backbone of our operations.",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* Hero Header */}
      <section className=" pt-20 flex items-center justify-center overflow-hidden">
        {/* <div className="absolute inset-0 bg-black/60" /> */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-none">
            The Visionaries <br />
            <span className="text-[#7c3aed]">Behind VoyageVoyager</span>
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl max-w-3xl mx-auto font-medium">
            We don&apos;t just plan trips; we architect the moments that define your journey through life.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 px-6 sm:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative bg-zinc-100 dark:bg-zinc-950 p-4 border border-zinc-200 dark:border-zinc-800">
            <Image
              src={legacyStory}
              alt="VoyageVoyager Legacy Story"
              width={800}
              height={600}
              className="object-cover"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#7c3aed] hidden md:flex items-center justify-center text-white font-black text-4xl p-8 leading-tight">
              EST. <br /> 2024
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-xs font-black text-[#7c3aed] uppercase tracking-[0.3em] mb-6"> Our Legacy </h2>
            <h3 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-8 uppercase tracking-tight leading-none">
              A Decade of <br /> Unfiltered Adventure.
            </h3>
            <div className="space-y-6 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
              <p>
                Founded on the belief that premium travel should be a transformative human experience, VoyageVoyager was born to bridge the gap between ordinary vacations and extraordinary journeys. 
              </p>
              <p>
                What started as a small council of global explorers has evolved into a worldwide network of travel architects, cultural experts, and logistics masters. We specialize in the unreachable, the unscripted, and the unforgettable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Block */}
      <section className="py-24 px-6 sm:px-10 lg:px-12 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#7c3aed]/10 skew-x-12 transform translate-x-1/2" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <div className="p-10 border-l-4 border-[#7c3aed] bg-zinc-950">
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-[#7c3aed] mb-4">Our Mission</h4>
            <p className="text-2xl md:text-3xl font-bold leading-tight uppercase tracking-tight italic">
              &quot;To curate travel experiences that challenge perspectives, celebrate culture, and set the gold standard for global exploration.&quot;
            </p>
          </div>
          <div className="p-10 border-l-4 border-white bg-zinc-950">
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-white mb-4">Our Vision</h4>
            <p className="text-2xl md:text-3xl font-bold leading-tight uppercase tracking-tight italic">
              &quot;To become the world&apos;s most trusted architects of bespoke luxury, defining the future of conscious and immersive adventure.&quot;
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6 sm:px-10 lg:px-12 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-xs font-black text-[#7c3aed] uppercase tracking-[0.3em] mb-4"> Specialized Edge </h2>
            <h3 className="text-4xl font-black text-black dark:text-white uppercase tracking-tighter">WHY VOYAGEVOYAGER?</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-zinc-200 dark:border-zinc-800">
            {values.map((value, id) => (
              <div key={id} className="p-12 bg-white dark:bg-black border-r border-zinc-200 dark:border-zinc-800 last:border-r-0 hover:bg-[#7c3aed] group transition-all duration-500">
                <div className="text-[#7c3aed] group-hover:text-white mb-8 transition-colors">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-black dark:text-white group-hover:text-white mb-4 uppercase tracking-tight transition-colors">
                  {value.title}
                </h4>
                <p className="text-zinc-500 dark:text-zinc-400 group-hover:text-white/80 transition-colors leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-16 border-t border-zinc-100 dark:border-zinc-900 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6 opacity-30 grayscale flex flex-wrap justify-between items-center gap-10">
          {["LuxuryTravelAssoc", "GlobalExpeditions", "EliteConciergeHub", "BespokeVoyages", "TrustTravelPanel"].map((partner) => (
            <span key={partner} className="text-sm font-black uppercase tracking-[0.3em] text-zinc-400">{partner}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
