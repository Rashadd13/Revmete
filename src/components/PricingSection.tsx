import React from 'react';
import { motion } from 'motion/react';
import { Check, Flame, MessageSquare, Star, Sparkles, PhoneCall } from 'lucide-react';
import { infrastructureTiers } from '../data';

interface PricingSectionProps {
  onPlanSelect: (planName: string) => void;
}

export default function PricingSection({ onPlanSelect }: PricingSectionProps) {
  return (
    <section id="sec-work" className="py-20 md:py-28 relative bg-[#02070c] border-y border-brand-border/40">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow mb-4 font-mono font-medium">
            <Star size={12} className="text-brand-yellow fill-brand-yellow/20" />
            Performance Alliances
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Three Ways to install <span className="text-brand-yellow">revmete. in your business</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            All our engagement models are tailored closely around your target volume. We restrict intake to just 2 to 3 premium consultancies per quarter to preserve engineering excellence.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {infrastructureTiers.map((plan, idx) => {
            const isOs = plan.id === 'tier-partner';
            const isEnterprise = plan.id === 'tier-enterprise';

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className={`relative flex flex-col p-6 sm:p-8 rounded-3xl border ${
                  isOs
                    ? 'border-brand-yellow bg-gradient-to-b from-[#0e1b27]/80 to-brand-card/90 shadow-[0_0_35px_rgba(251,170,25,0.08)]'
                    : 'border-brand-border bg-brand-card/80 hover:border-gray-700'
                } transition-all duration-300`}
              >
                {/* Popular label indicator */}
                {isOs && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3.5 py-1 rounded-full bg-brand-yellow text-brand-bg text-[10px] font-mono font-black uppercase tracking-widest shadow-lg">
                    <Flame size={10} className="fill-brand-bg text-brand-bg" />
                    RECOMMENDED ALLIANCE
                  </div>
                )}

                {/* Card Title Details */}
                <div className="mb-6">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#788e9f] uppercase">
                    {plan.tagline}
                  </span>
                  <h3 className="font-display font-black text-2xl text-white mt-1.5 flex items-center gap-2">
                    {plan.title}
                    {isOs && <Sparkles size={16} className="text-brand-yellow animate-pulse" />}
                  </h3>
                  <p className="text-sm text-gray-400 mt-3 leading-relaxed min-h-[60px] font-sans">
                    {plan.description}
                  </p>
                </div>

                {/* Investment Tagline, Pricing replacement */}
                <div className="border-y border-brand-border/60 py-4.5 mb-6 flex flex-col gap-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">
                    INVESTMENT STRUCTURE
                  </span>
                  <span className="text-xl sm:text-2xl font-display font-black text-brand-yellow">
                    {plan.investmentModel}
                  </span>
                </div>

                {/* Features list */}
                <ul className="space-y-3.5 mb-8 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <span className={`p-0.5 rounded-full mt-0.5 shrink-0 ${
                        isOs ? 'bg-brand-yellow/10 text-brand-yellow' : 'bg-brand-border text-white'
                      }`}>
                        <Check size={12} className="stroke-[2.5]" />
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button CTA trigger */}
                <a
                  id={`cta-btn-${plan.id}`}
                  href="https://calendly.com/revmete-/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 text-xs font-black tracking-widest uppercase rounded-2xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                    isOs
                      ? 'bg-brand-yellow text-brand-bg hover:bg-white hover:scale-[1.02] shadow-xl shadow-brand-yellow/5'
                      : 'bg-brand-card-light text-white border border-brand-border hover:border-brand-purple hover:text-brand-purple hover:scale-[1.02]'
                  }`}
                >
                  {isEnterprise ? (
                    <>
                      Book Bespoke Consultation
                      <MessageSquare size={13} />
                    </>
                  ) : (
                    <>
                      Apply To Partner
                      <PhoneCall size={12} className="fill-current" />
                    </>
                  )}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
