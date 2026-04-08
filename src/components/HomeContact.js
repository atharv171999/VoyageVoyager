"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";

export default function HomeContact() {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated EmailJS submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      form.current.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section className="py-24 px-6 sm:px-10 lg:px-12 bg-white dark:bg-black border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Copy & Info */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white uppercase tracking-tighter mb-6 leading-none">
                Planning your next <br />
                <span className="text-[#7c3aed]">Great Escape?</span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg font-medium leading-relaxed max-w-lg">
                Whether it&apos;s a private villa in Santorini or a luxury trek through the Himalayas, our expert concierge team is ready to craft your perfect itinerary.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[#7c3aed] flex items-center justify-center flex-shrink-0">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Direct Inquiry</p>
                  <p className="text-sm font-bold text-black dark:text-white">hello@voyagevoyager.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[#7c3aed] flex items-center justify-center flex-shrink-0">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Direct Help</p>
                  <p className="text-sm font-bold text-black dark:text-white">+91 93407 99512</p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <Link href="/contact" className="text-sm font-black uppercase tracking-widest text-[#7c3aed] hover:underline flex items-center gap-2 transition-all">
                Visit our full contact center
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column: Sharp Contact Form */}
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 shadow-2xl">
            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    placeholder="Name"
                    className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all placeholder:text-zinc-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    placeholder="xyz@example.com"
                    className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all placeholder:text-zinc-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
                  General Inquiry
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="How can we help you plan your next trip?"
                  className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all resize-none placeholder:text-zinc-300"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase text-xs tracking-[0.2em] transition-all hover:bg-[#7c3aed] dark:hover:bg-[#7c3aed] hover:text-white disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Request"}
              </button>

              {isSuccess && (
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-[#7c3aed] text-[#7c3aed] text-xs font-bold text-center uppercase tracking-widest">
                  Thank you! We&apos;ll be in touch.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
