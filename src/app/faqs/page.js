"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import faqsHero from "@/components/assests/images/faqs-hero.png";

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className="border border-zinc-200 dark:border-zinc-800 overflow-hidden mb-4 transition-all">
      <button
        onClick={onClick}
        className={`w-full flex justify-between items-center p-6 text-left transition-colors ${
          isOpen ? "bg-zinc-50 dark:bg-zinc-900" : "bg-white dark:bg-black"
        }`}
      >
        <span className="text-lg font-black uppercase tracking-tight text-black dark:text-white leading-tight pr-8">
          {title}
        </span>
        <div className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
          <svg className="w-5 h-5 text-[#7c3aed]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-base font-medium leading-relaxed bg-white dark:bg-black">
          {content}
        </div>
      </div>
    </div>
  );
};

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeId, setActiveId] = useState(null);

  const categories = ["All", "Booking", "Cancellations", "Logistics"];

  const faqs = [
    {
      id: 1,
      category: "Booking",
      title: "How do I book a tour with VoyageVoyager?",
      content: "Simply browse our 'Tours' gallery, click 'Explore More' on any destination, and fill out the Booking Form. Our travel specialists will contact you within 24 hours to finalize your itinerary."
    },
    {
      id: 2,
      category: "Booking",
      title: "Can I customize an existing tour package?",
      content: "Absolutely. All our listed tours serve as expert templates. You can request changes to accommodations, duration, or specific activities during the booking process."
    },
    {
      id: 3,
      category: "Cancellations",
      title: "What is your refund policy?",
      content: "Cancellations made 60+ days before departure receive a 100% refund. 30-60 days receive a 50% refund. Cancellations within 30 days are generally non-refundable unless covered by premium travel insurance."
    },
    {
      id: 4,
      category: "Cancellations",
      title: "How do I cancel my booking?",
      content: "To cancel, please email support@voyagevoyager.com with your Booking ID in the subject line. We process all cancellation requests within 2 business days."
    },
    {
      id: 5,
      category: "Logistics",
      title: "Are international flights included?",
      content: "Our listed prices typically cover internal transport and luxury transfers within the destination. International flights can be added to your package as an optional concierge service."
    },
    {
      id: 6,
      category: "Logistics",
      title: "What kind of accommodations do you provide?",
      content: "We partner exclusively with hand-picked 5-star hotels, luxury boutique villas, and high-end heritage properties that meet our rigorous standards for service and design."
    },
    {
      id: 7,
      category: "Booking",
      title: "Do you offer group discounts?",
      content: "Yes, for groups of 6 or more travelers, we offer preferential pricing. Please mention your group size when submitting your booking request."
    },
    {
      id: 8,
      category: "Logistics",
      title: "Is travel insurance mandatory?",
      content: "While not strictly mandatory for all regions, VoyageVoyager strongly recommends comprehensive travel insurance for all our guests to cover unforeseen medical or travel interruptions."
    }
  ];

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesSearch = 
        faq.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* Hero Header */}
      {/* <section className="relative h-[40vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <Image src={faqsHero} alt="Customer Support" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
            How Can We Help?
          </h1>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto font-medium">
            Everything you need to know about your next luxury journey with VoyageVoyager.
          </p>
        </div>
      </section> */}

      {/* Main Content Hub */}
      <section className="py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Controls: Search & Category */}
          <div className="flex flex-col md:flex-row gap-6 mb-12 items-center">
            {/* Search */}
            <div className="relative w-full md:flex-1">
              <input
                type="text"
                placeholder="Search for questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-bold text-sm outline-none focus:ring-1 focus:ring-[#7c3aed] transition-all"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter */}
            <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 w-full md:w-auto overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeCategory === cat ? "bg-white dark:bg-black text-[#7c3aed] shadow-sm" : "text-zinc-500 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion List */}
          <div className="min-h-[400px]">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  title={faq.title}
                  content={faq.content}
                  isOpen={activeId === faq.id}
                  onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
                />
              ))
            ) : (
              <div className="text-center py-20 border border-dashed border-zinc-200 dark:border-zinc-800">
                <p className="text-zinc-400 font-bold uppercase text-xs tracking-widest">
                  No matches found for &quot;{searchQuery}&quot;
                </p>
              </div>
            )}
          </div>

          {/* "Still have questions?" - CTA */}
          <div className="mt-20 p-10 bg-black dark:bg-white border-l-8 border-[#7c3aed]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black text-white dark:text-black uppercase tracking-tight mb-2">
                  Still have questions?
                </h3>
                <p className="text-zinc-400 dark:text-zinc-500 font-bold">
                  Our specialized travel concierge team is available 24/7 to assist you.
                </p>
              </div>
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-[#7c3aed] text-white font-black uppercase text-xs tracking-[0.2em] transform transition-all hover:scale-105 active:scale-95 shadow-xl shadow-purple-500/20"
              >
                Contact Concierge
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
