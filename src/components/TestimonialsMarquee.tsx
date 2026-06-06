import React from 'react';
import { Sparkles } from 'lucide-react';

export default function TestimonialsMarquee() {
  const brands = [
    { name: 'APOLLO ADVISORY', style: 'font-display tracking-[0.2em] font-extrabold text-xs uppercase text-brand-purple/80' },
    { name: 'VANCE & CO', style: 'font-serif tracking-widest font-black text-sm italic text-gray-400' },
    { name: 'STANTON VENTURES', style: 'font-mono tracking-widest font-bold text-xs text-brand-yellow/80' },
    { name: 'ROSTOVA B2B', style: 'font-sans tracking-wide font-medium text-sm text-gray-300' },
    { name: 'REED PEAK GLOBAL', style: 'font-display tracking-[0.15em] font-light text-xs text-brand-green/80' },
    { name: 'DELTA PARTNERS', style: 'font-sans tracking-tighter font-black text-sm uppercase text-gray-500' },
    { name: 'VERTEX LABS', style: 'font-serif tracking-wide font-normal text-sm text-gray-400' },
    { name: 'COHORT ACQUISITIONS', style: 'font-mono tracking-[0.1em] font-medium text-xs text-teal-400' },
    { name: 'BROOKS STEERING', style: 'font-display tracking-[0.25em] font-semibold text-xs text-brand-purple' },
  ];

  // Double list to allow seamless loop
  const doubleBrands = [...brands, ...brands, ...brands];

  return (
    <section id="marquee-section" className="py-10 border-y border-brand-border/40 bg-[#02070c] overflow-hidden relative">
      <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-4 flex items-center justify-center gap-2">
        <Sparkles size={11} className="text-brand-yellow" />
        <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">IN USE BY PRE-QUALIFIED B2B FIRMS GENERATING MULTIPLE SIX & SEVEN FIGURES</span>
        <Sparkles size={11} className="text-brand-yellow" />
      </div>

      <div className="relative flex items-center">
        {/* Scrolling container */}
        <div className="flex w-full select-none overflow-hidden">
          <div className="animate-marquee flex gap-12 md:gap-20 items-center justify-around whitespace-nowrap">
            {doubleBrands.map((brand, i) => (
              <div
                key={`${brand.name}-${i}`}
                className={`text-gray-400 hover:text-white transition-colors duration-300 font-medium select-none ${brand.style}`}
              >
                {brand.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
