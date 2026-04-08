"use client";

import React, { useRef, useState } from "react";

export default function BookingForm({ tourTitle, tourPrice }) {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Placeholder for EmailJS integration
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_USER_ID')

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      form.current.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 shadow-xl">
      <div className="mb-8">
        <h3 className="text-xl font-bold text-black dark:text-white mb-1 uppercase tracking-tight">
          Book This Tour
        </h3>
        <p className="text-zinc-500 text-sm">
          Plan your adventure to {tourTitle}
        </p>
      </div>

      <div className="mb-8 p-4 bg-white dark:bg-black border-l-4 border-[#7c3aed]">
        <div className="text-zinc-500 text-xs uppercase font-bold tracking-widest mb-1">
          Starting From
        </div>
        <div className="text-2xl font-black text-black dark:text-white">
          {tourPrice}
        </div>
      </div>

      <form ref={form} onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="user_name"
            required
            className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all"
            placeholder="Name"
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
            className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all"
            placeholder="xyz@example.com"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
              Travelers
            </label>
            <input
              type="number"
              name="travelers"
              min="1"
              required
              className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all"
              placeholder="1"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
              Preferred Date
            </label>
            <input
              type="date"
              name="date"
              required
              className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all cursor-pointer"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
            Special Requests
          </label>
          <textarea
            name="message"
            rows="3"
            className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-1 focus:ring-[#7c3aed] outline-none transition-all resize-none"
            placeholder="Any allergies or dietary needs?"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase text-xs tracking-[0.2em] hover:bg-[#7c3aed] dark:hover:bg-[#7c3aed] hover:text-white transition-all disabled:opacity-50"
        >
          {isSubmitting ? "Processing..." : "Confirm Booking"}
        </button>

        {isSuccess && (
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 text-[#7c3aed] text-xs font-bold text-center border border-[#7c3aed]">
            Request Sent! We will contact you shortly.
          </div>
        )}
      </form>
    </div>
  );
}
