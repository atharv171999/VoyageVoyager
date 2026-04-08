"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import contactBanner from "@/components/assests/images/contact-hero-new.png";

export default function ContactPage() {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace these with your actual EmailJS Service ID, Template ID, and Public Key
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
    
    // Simulating successful submission for demo purposes
    setTimeout(() => {
      console.log("Form submitted!");
      setIsSubmitting(false);
      setIsSuccess(true);
      form.current.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      title: "Our Office",
      detail: "Flat number 2/2, SAG centre (SAI) jetpura,\nnear rudraksh hotel, Dhar (MP)\nPin-454001",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: "Office Hours",
      detail: "Mon - Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 4:00 PM",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Get in Touch",
      detail: "+91 93407 99512\nhello@voyagevoyager.com",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen ">
      {/* Hero Header */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <Image
          src={contactBanner}
          alt="Contact VoyageVoyager"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
            Connect with VoyageVoyager
          </h1>
          <p className="text-zinc-200 text-lg max-w-2xl mx-auto">
            Ready for your next adventure? Reach out to our specialized travel experts today.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-24 px-6 sm:px-10 lg:px-12 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact Form */}
          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 md:p-12 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-8">
              Send us a Message
            </h2>
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-500 uppercase mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    placeholder="Name"
                    className="w-full px-5 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-black dark:text-white focus:ring-2 focus:ring-[#7c3aed] transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-500 uppercase mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    placeholder="xyz@example.com"
                    className="w-full px-5 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-black dark:text-white focus:ring-2 focus:ring-[#7c3aed] transition-all outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-500 uppercase mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Inquiry about Tour"
                  className="w-full px-5 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-black dark:text-white focus:ring-2 focus:ring-[#7c3aed] transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-500 uppercase mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell us about your travel plans..."
                  className="w-full px-5 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-black dark:text-white focus:ring-2 focus:ring-[#7c3aed] transition-all outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#7c3aed] text-white font-bold rounded-xl hover:bg-[#6d28d9] transition-all shadow-lg hover:shadow-purple-500/30 active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                )}
              </button>

              {isSuccess && (
                <div className="mt-4 p-4 bg-[#eff5ea] text-black font-medium border border-[#8dfb01] rounded-xl flex items-center justify-center gap-2 animate-fade-in">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Message sent successfully!
                </div>
              )}
            </form>
          </div>

          {/* Right: Info Cards & Map */}
          <div className="flex flex-col gap-10">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="p-8 rounded-2xl bg-white dark:bg-black border border-zinc-100 dark:border-zinc-800 shadow-sm flex items-start gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-[#7c3aed] flex items-center justify-center">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-black dark:text-white mb-2">
                      {info.title}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400 whitespace-pre-line leading-relaxed">
                      {info.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stylish Map Placeholder */}
            <div className="flex-1 relative rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-lg min-h-[300px]">
              <Image
                src={contactBanner} // Using the same banner or another scenic image
                alt="Map Placeholder"
                fill
                className="object-cover opacity-50 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#7c3aed]/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="px-6 py-3 bg-white dark:bg-black rounded-full shadow-2xl flex items-center gap-3 border border-zinc-100 dark:border-zinc-800">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
                  <span className="font-bold text-black dark:text-white text-sm">
                    VoyageVoyager Headquarters, Dhar (MP)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
