"use client";

import React, { useState } from "react";

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className="border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden mb-4 transition-all hover:shadow-md">
      <button
        onClick={onClick}
        className={`w-full flex justify-between items-center p-6 text-left transition-colors ${
          isOpen ? "bg-[#eff5ea] dark:bg-zinc-800/50" : "bg-white dark:bg-black"
        }`}
      >
        <span className="text-xl font-bold text-black dark:text-white leading-tight">
          {title}
        </span>
        <div
          className={`transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <svg
            className="w-6 h-6 text-zinc-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
};

export default function TermsPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sections = [
    {
      title: "1. Agreement to Terms",
      content:
        "By accessing and using the VoyageVoyager website and services, you agree to be bound by these Terms and Conditions. These terms apply to all visitors, users, and others who access or use the Service.",
    },
    {
      title: "2. Booking and Payments",
      content:
        "A deposit of 30% of the total tour price is required at the time of booking to secure your reservation. The remaining balance must be paid in full no later than 30 days before the tour's scheduled departure date. We accept all major credit cards and bank transfers.",
    },
    {
      title: "3. Cancellation and Refunds",
      content:
        "Cancellations made more than 60 days before the tour date are eligible for a full refund of the deposit. Cancellations made between 30 and 60 days before the tour will receive a 50% refund. Cancellations made within 30 days of the tour are non-refundable.",
    },
    {
      title: "4. Travel Insurance",
      content:
        "VoyageVoyager strongly recommends that all travelers purchase comprehensive travel insurance at the time of booking. This insurance should cover trip cancellation, medical emergencies, personal accidents, and loss of luggage or personal belongings.",
    },
    {
      title: "5. Passports and Visas",
      content:
        "It is the sole responsibility of the traveler to ensure they have a valid passport (with at least 6 months validity from the date of return) and all necessary visas and health certificates for the destinations visited during the tour.",
    },
    {
      title: "6. Limitation of Liability",
      content:
        "VoyageVoyager acts only as an agent for the hotels, airlines, and local tour operators. We are not liable for any acts, errors, omissions, or negligence of these third-party providers, nor for any personal injury, property damage, or other loss resulting therefrom.",
    },
    {
      title: "7. Privacy and Data Support",
      content:
        "Your privacy is important to us. We only collect and use your personal information as necessary to provide our travel services. For detailed info, please contact our legal team at legal@voyagevoyager.com or review our full Privacy Policy.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-24 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <header className="mb-16 pb-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white mb-6 tracking-tight">
            Terms & Conditions
          </h1>
          <div className="w-20 h-1.5 bg-[#7c3aed] rounded-full" />
        </header>

        {/* Content Section (Accordion) */}
        <div className="transition-all duration-500">
          {sections.map((section, index) => (
            <AccordionItem
              key={section.title}
              title={section.title}
              content={section.content}
              isOpen={activeIndex === index}
              onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
            />
          ))}
        </div>

        {/* Footer Support Prompt */}
        <div className="mt-16 p-8 rounded-2xl bg-[#eff5ea] dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800">
          <h3 className="text-xl font-bold text-black dark:text-white mb-3">
            Have questions about our terms?
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6 font-medium">
            Our legal and support teams are here to help you understand your rights and responsibilities.
          </p>
          <a
            href="mailto:support@voyagevoyager.com"
            className="inline-flex items-center font-bold text-[#7c3aed] hover:underline"
          >
            Contact Legal Support
            <svg
              className="ml-2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
