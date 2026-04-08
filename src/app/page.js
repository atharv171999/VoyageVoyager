"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import AboutSummary from "@/components/AboutSummary";
import TourCard from "@/components/TourCard";
import HomeContact from "@/components/HomeContact";
import { tours } from "@/data/toursData";

export default function Home() {
  const [featuredTours, setFeaturedTours] = useState([]);

  useEffect(() => {
    // Shuffle and pick 12 tours randomly
    const shuffled = [...tours].sort(() => 0.5 - Math.random());
    setFeaturedTours(shuffled.slice(0, 12));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Hero />
      <AboutSummary />

      {/* Featured Destinations Section */}
      <section className="py-24 px-6 sm:px-10 lg:px-12 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white uppercase tracking-tighter mb-4">
              Our Featured Destinations
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto font-medium">
              Discover a hand-picked selection of our most immersive luxury experiences from across the globe.
            </p>
          </div>

          {/* Tour Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {featuredTours.map((tour) => (
              <TourCard
                key={tour.id}
                id={tour.id}
                title={tour.title}
                location={tour.location}
                price={tour.price}
                duration={tour.duration}
                image={tour.image}
              />
            ))}
          </div>

          {/* View All Button */}
          <div className="flex justify-center">
            <Link 
              href="/tours" 
              className="px-12 py-5 bg-black dark:bg-white text-white dark:text-black font-black uppercase text-sm tracking-[0.2em] transition-all hover:bg-[#7c3aed] dark:hover:bg-[#7c3aed] hover:text-white shadow-xl shadow-purple-500/10 active:scale-95"
            >
              View All Tours
            </Link>
          </div>
        </div>
      </section>

      <HomeContact />
    </div>
  );
}
