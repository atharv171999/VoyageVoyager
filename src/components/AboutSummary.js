import React from "react";
import Image from "next/image";
import Link from "next/link";
import summaryImg from "./assests/images/about-summary.png";

const AboutSummary = () => {
  return (
    <section className=" py-24 px-6 sm:px-10 lg:px-12 bg-white dark:bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative group">
            <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={summaryImg}
                alt="Traveler exploring new horizons"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#eff5ea] dark:bg-zinc-800 -z-10 rounded-full blur-2xl opacity-50" />
          </div>

          {/* Text Side */}
          <div className="flex flex-col items-start">
            <h2 className="text-[#7c3aed] font-bold text-sm uppercase tracking-widest mb-4">
              Our Passion for Travel
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-black dark:text-white mb-6 leading-tight">
              Every Journey Tells <br />
              <span className="text-zinc-400">a Distinctive Story.</span>
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-8">
              At VoyageVoyager, we believe that travel is more than just a destination—it&apos;s about the moments that shape who we are. Founded by explorers, for explorers, we specialize in crafting immersive experiences that bridge the gap between ordinary vacations and life-changing adventures.
            </p>

            <div className="space-y-4 mb-10 w-full">
              {[
                "Curated Luxury Experiences",
                "Authentic Local Interactions",
                "24/7 Global Support Network",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#8dfb01] flex items-center justify-center">
                    <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                  </div>
                  <span className="text-black dark:text-white font-medium text-lg">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="px-8 py-4 bg-[#7c3aed] text-white font-bold rounded-xl hover:bg-[#6d28d9] transition-all shadow-lg hover:shadow-purple-500/30 transform hover:-translate-y-1 active:translate-y-0"
            >
              Learn More About Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSummary;
