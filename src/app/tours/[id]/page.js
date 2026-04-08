"use client";

import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { tours } from "@/data/toursData";
import BookingForm from "@/components/BookingForm";

export default function TourDetailsPage() {
  const { id } = useParams();
  const tour = tours.find((t) => t.id === parseInt(id));

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Tour not found</h2>
          <Link href="/tours" className="text-[#7c3aed] hover:underline">
            Back to all tours
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        {/* Hero Content */}
        <div className="absolute bottom-12 left-0 w-full px-6 sm:px-10 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-[#7c3aed] text-white text-[10px] font-black uppercase tracking-widest">
                {tour.category}
              </span>
              <span className="px-3 py-1 bg-white text-black text-[10px] font-black uppercase tracking-widest">
                {tour.duration}
              </span>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-4">
              {tour.title}
            </h1>
            <div className="flex items-center gap-2 text-zinc-300 font-bold">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span>{tour.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Information Column */}
          <div className="lg:col-span-7">
            <div className="mb-12">
              <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tight mb-6">
                Experience the Adventure
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed whitespace-pre-line">
                {tour.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="mb-12">
              <h3 className="text-xl font-black text-black dark:text-white uppercase tracking-tighter mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                Tour Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {tour.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-[#7c3aed] text-white flex items-center justify-center text-[10px] font-bold">
                      0{index + 1}
                    </div>
                    <span className="text-zinc-700 dark:text-zinc-300 font-bold text-sm leading-tight">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Info Section */}
            <div>
              <h3 className="text-xl font-black text-black dark:text-white uppercase tracking-tighter mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                What to Expect
              </h3>
              <div className="prose prose-zinc dark:prose-invert max-w-none">
                <p>
                  VoyageVoyager is committed to providing a seamless and high-value experience. This tour has been meticulously planned to balance structured activities with personal exploration time. 
                </p>
                <p>
                  Stay in premium hand-picked properties, travel in private luxury vehicles, and gain access to exclusive locations that aren&apos;t available to the general public. Our specialized guides are experts in the region&apos;s history, culture, and hidden gems.
                </p>
              </div>
              
              <div className="mt-12 p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <h4 className="font-black uppercase text-xs tracking-widest text-zinc-400 mb-4">
                  Need more information?
                </h4>
                <p className="text-sm font-bold text-black dark:text-white">
                  Contact our travel specialists at <span className="text-[#7c3aed]">hello@voyagevoyager.com</span> for a customized itinerary.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar: Booking Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <BookingForm 
                tourTitle={tour.title} 
                tourPrice={tour.price} 
              />
              
              <div className="mt-8 p-6 bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30">
                <h4 className="text-xs font-black uppercase text-[#7c3aed] mb-3">
                  VoyageVoyager Guarantee
                </h4>
                <ul className="space-y-3">
                  {[
                    "Zero Cancellation Fees up to 7 days before",
                    "Premium Private Luxury Transport",
                    "Hand-picked 5-Star Accommodations",
                    "24/7 Concierge Support on Trip"
                  ].map((item, id) => (
                    <li key={id} className="flex items-center gap-3 text-[11px] font-bold text-zinc-600 dark:text-zinc-400">
                      <svg fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4 text-green-500 flex-shrink-0">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
