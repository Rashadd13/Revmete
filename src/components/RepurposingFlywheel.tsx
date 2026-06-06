import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, Check, TrendingUp, MessageSquare, Database, Sparkles, CheckCircle, Zap } from 'lucide-react';

export default function RepurposingFlywheel() {
  const dynamicChannels = [
    {
      name: 'Omnipresent Traffic',
      icon: <TrendingUp size={18} className="text-pink-400" />,
      color: 'border-pink-500/30 text-pink-400 bg-pink-950/10 hover:border-pink-400/60',
      pos: 'top-6 left-12 lg:top-12 lg:left-24',
      delay: 0,
    },
    {
      name: 'Automated CRM Sync',
      icon: <Database size={18} className="text-rose-500" />,
      color: 'border-red-500/30 text-rose-500 bg-red-950/10 hover:border-red-400/60',
      pos: 'bottom-8 left-8 lg:bottom-16 lg:left-20',
      delay: 0.4,
    },
    {
      name: 'Pre-vetted Warm Setters',
      icon: <MessageSquare size={18} className="text-teal-400" />,
      color: 'border-cyan-500/30 text-teal-400 bg-cyan-950/10 hover:border-cyan-400/60',
      pos: 'top-10 right-8 lg:top-20 lg:right-20',
      delay: 0.8,
    },
    {
      name: 'Direct SMS Rescheduling',
      icon: <RefreshCw size={18} className="text-blue-400" />,
      color: 'border-blue-500/30 text-blue-400 bg-blue-950/10 hover:border-blue-400/60',
      pos: 'bottom-6 right-12 lg:bottom-12 lg:right-24',
      delay: 1.2,
    },
  ];

  return (
    <section id="flywheel-section" className="py-20 md:py-28 relative grid-overlay border-y border-brand-border/40 bg-[#020609]">
      <div className="absolute top-0 bottom-0 left-0 right-0 bg-[#03090e]/50 backdrop-blur-[1px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow font-mono font-medium">
              <RefreshCw size={12} className="text-brand-yellow animate-spin" style={{ animationDuration: '4s' }} />
              Organic & Paid Syndicates
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              High-Velocity <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-purple">Acquisition Loops</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">
              We compile and integrate custom acquisition loops that maximize lead life. A single warm lead never gets wasted—our intelligent SMS triggers, setter databases, and retargeting systems re-activate prospects automatically.
            </p>

            <ul className="space-y-3.5 pt-2">
              {[
                'Capture high-ticket interest instantly through VSL sequences',
                'Adapt automated qualifying surveys to map buyer budgets',
                'Simultaneously deploy setters in social media & SMS feeds',
                'Transparent dashboard tracking handles conversion loops',
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="p-1 rounded-full bg-brand-yellow/10 text-brand-yellow mt-0.5">
                    <Check size={12} />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Visual Flight Wheel Diagram */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[360px] lg:min-h-[480px]">
            {/* Spinning background rings */}
            <div className="absolute h-64 w-64 md:h-80 md:w-80 rounded-full border border-brand-border/30 animate-pulse pointer-events-none" />
            <div className="absolute h-80 w-80 md:h-[380px] md:w-[380px] rounded-full border border-brand-border/10 border-dashed pointer-events-none" />

            {/* Orbiting Platform Cylinders */}
            {dynamicChannels.map((channel, idx) => (
              <motion.div
                key={channel.name}
                initial={{ y: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  delay: channel.delay,
                  ease: 'easeInOut',
                }}
                className={`absolute ${channel.pos} z-20 flex items-center gap-2.5 pl-3.5 pr-4 py-2 rounded-2xl border border-brand-border bg-brand-card/90 shadow-xl transition-all duration-300 ${channel.color}`}
              >
                {channel.icon}
                <span className="text-xs font-semibold tracking-wide">{channel.name}</span>
              </motion.div>
            ))}

            {/* Core Central Flywheel Button */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: 'easeInOut',
              }}
              className="relative z-10 h-36 w-36 md:h-44 md:w-44 rounded-full bg-brand-card border-2 border-brand-yellow flex flex-col items-center justify-center p-4 text-center shadow-[0_0_50px_rgba(251,170,25,0.15)] group hover:border-white transition-all duration-300 cursor-pointer"
            >
              <div className="p-2 bg-brand-yellow/10 text-brand-yellow rounded-full mb-2 group-hover:bg-white/10 group-hover:text-white transition-colors">
                <RefreshCw size={24} className="text-brand-yellow animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <span className="font-display font-black text-xs md:text-sm tracking-wider uppercase text-white/95">
                AUTOMATION
              </span>
              <span className="font-display font-medium text-[10px] md:text-xs text-brand-yellow group-hover:text-white transition-colors">
                Acquisition Core
              </span>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
