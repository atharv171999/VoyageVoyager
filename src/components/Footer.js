import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/components/assests/images/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    quickLinks: [
      { name: "Home", href: "/" },
      { name: "Tours", href: "/tours" },
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
    destinations: [
      { name: "Goa", href: "/tours?q=goa" },
      { name: "Bali", href: "/tours?q=bali" },
      { name: "Dubai", href: "/tours?q=dubai" },
      { name: "Manali", href: "/tours?q=manali" },
    ],
    support: [
      { name: "FAQs", href: "/faqs" },
      { name: "Cancellation Policy", href: "/terms" },
      { name: "Refund Policy", href: "/terms" },
      { name: "Terms & Conditions", href: "/terms" },
    ],
  };

  return (
    <footer className="w-full bg-[#0a0a0a] text-white pt-20 pb-10 px-6 sm:px-10 lg:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black tracking-tighter text-[#7c3aed]">VoyageVoyager</h2>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Redefining global exploration with curated luxury tours and immersive storytelling. Discover the world&apos;s most beautiful destinations with VoyageVoyager.
            </p>
            <div className="flex flex-col gap-2 border-t border-zinc-900 pt-6">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#7c3aed]">Visit Us</p>
              <p className="text-zinc-500 text-[11px] leading-relaxed">
                Flat 2/2, SAG centre (SAI) jetpura, near rudraksh hotel, Dhar (MP) - 454001
              </p>
              <p className="text-zinc-500 text-[11px] font-bold">+91 93407 99512</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#7c3aed]">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-zinc-500 hover:text-white text-sm font-bold transition-all">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#7c3aed]">Popular Destinations</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-zinc-500 hover:text-white text-sm font-bold transition-all">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#7c3aed]">Customer Support</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-zinc-500 hover:text-white text-sm font-bold transition-all">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-zinc-900 w-full mb-10" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
              Payment Methods
            </p>
            <p className="text-zinc-600 text-[10px] font-medium max-w-sm text-center md:text-left">
              We accept all major credit/debit cards, UPI, and net banking for seamless global bookings.
            </p>
          </div>

          <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
            Copyright ©2024 <span className="text-white">VoyageVoyager</span>. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
