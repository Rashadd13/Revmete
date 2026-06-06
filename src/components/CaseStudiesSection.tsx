import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowUpRight, CheckCircle, Sparkles, Trophy } from 'lucide-react';
import { caseStudies } from '../data';

export default function CaseStudiesSection() {
  return (
    <section id="sec-case-studies" className="py-20 md:py-28 relative bg-brand-bg grid-overlay border-t border-brand-border/45">
      
      {/* Decorative center ring */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow mb-4 font-mono font-medium">
            <Trophy size={12} className="text-brand-yellow" />
            Empirical Scaling Records
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Our Case Studies: <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-green">Proof in Numbers</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Deep architecture overhauls and strategic implementations that transformed stagnant channels into highly profitable engines. No theories, just absolute growth.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative flex flex-col rounded-3xl border border-brand-border bg-[#03090f]/70 overflow-hidden hover:border-brand-purple/55 transition-all duration-300 shadow-xl"
            >
              {/* Image banner display */}
              <div className="aspect-[16/10] relative overflow-hidden bg-black">
                <img
                  src={study.image}
                  alt={study.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.7] group-hover:brightness-[0.8]"
                />

                {/* Left Tag banner top-floating */}
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded bg-[#01060a]/80 backdrop-blur-md border border-white/10 text-[9px] font-mono tracking-widest text-[#dfdfdf] uppercase font-bold">
                  {study.tag}
                </div>

                {/* Growth result metric badge banner */}
                <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-xl bg-brand-green border border-brand-green/30 text-[10.5px] font-mono font-extrabold text-white uppercase shadow-md flex items-center gap-1">
                  <Sparkles size={11} className="fill-current animate-pulse text-white" />
                  {study.metrics}
                </div>
              </div>

              {/* Informational Text Context cards */}
              <div className="p-6 bg-[#040c13] border-t border-brand-border/50 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-black text-base md:text-lg text-white group-hover:text-brand-purple transition-colors leading-snug">
                    {study.title}
                  </h4>
                  <p className="text-xs text-gray-400 mt-2.5 leading-relaxed font-normal min-h-[50px]">
                    {study.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-brand-border/30 pt-4 mb-6">
                    <span className="text-[9px] font-mono tracking-wider text-gray-500 uppercase block mb-1 font-bold">
                      KEY CORE PILLES ERECTED
                    </span>
                    {study.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle size={11} className="text-brand-green shrink-0 bg-brand-green/10 rounded-full" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="https://calendly.com/revmete-/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-brand-card-light hover:bg-[#071524] border border-brand-border hover:border-brand-purple text-xs font-bold uppercase tracking-wider text-white rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-2 group-hover:scale-[1.01]"
                >
                  Apply For Similar Outcomes
                  <ArrowUpRight size={14} className="stroke-[2]" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
