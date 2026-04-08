import React from "react";
import Image from "next/image";
import Link from "next/link";

const TourCard = ({ id, image, title, location, price, duration }) => {
  return (
    <div className="bg-white dark:bg-zinc-900 overflow-hidden shadow-lg border border-zinc-100 dark:border-zinc-800 transition-all hover:shadow-2xl flex flex-col h-full group">
      {/* Tour Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        {/* Price Tag Overlay */}
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/90 backdrop-blur-md px-3 py-1.5 shadow-lg">
          <span className="text-zinc-900 dark:text-white font-bold text-xs uppercase tracking-wider">
            From {price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-shrink-0 w-5 h-5 bg-purple-50 dark:bg-purple-900/20 text-[#7c3aed] flex items-center justify-center">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest truncate">
            {location}
          </span>
        </div>

        <h3 className="text-lg font-bold text-black dark:text-white mb-4 line-clamp-1 group-hover:text-[#7c3aed] transition-colors leading-tight">
          {title}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-medium text-xs">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{duration}</span>
          </div>

          <Link 
            href={`/tours/${id}`}
            className="px-5 py-2.5 bg-[#7c3aed] text-white font-bold hover:bg-[#6d28d9] transition-all transform active:scale-95 text-sm shadow-md shadow-purple-500/20"
          >
            Explore More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
