"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/toursData";
import heroBanner from "@/components/assests/images/discovery-hero-alt.png";

export default function ToursPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "India", "Global"];

  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      const matchesSearch = 
        tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        activeCategory === "All" || tour.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Header */}
      {/* <section className="relative h-[40vh] md:h-[70vh] flex items-center justify-center overflow-hidden px-6">
        <Image
          src={heroBanner}
          alt="Curated Destinations"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Global Destinations
          </h1>
          <p className="text-zinc-200 text-lg md:text-xl lg:px-12 mx-auto leading-relaxed">
            Discover 32 unique world-class destinations curated for the modern explorer. From the heart of India to the peaks of Switzerland.
          </p>
        </div>
      </section> */}

      {/* Filter Bar */}
      <section className="sticky top-20 z-30 bg-white/90 dark:bg-black/90 backdrop-blur-xl border-b border-zinc-100 dark:border-zinc-800 py-6 px-6 sm:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
          {/* Category Tabs */}
          <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-1 md:px-8 py-2.5 text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-white dark:bg-black text-[#7c3aed] shadow-sm"
                    : "text-zinc-500 hover:text-black dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-black dark:text-white focus:ring-2 focus:ring-[#7c3aed] outline-none transition-all"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Tour Grid */}
      <section className="py-16 px-6 sm:px-10 lg:px-12 bg-white dark:bg-black min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          {filteredTours.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredTours.map((tour) => (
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
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-zinc-400 mb-2">No destinations found</h3>
              <p className="text-zinc-500">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
