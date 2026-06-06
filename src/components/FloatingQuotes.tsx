import { motion } from 'motion/react';
import { Quote, TrendingUp, Sparkles, Heart } from 'lucide-react';
import { heroQuotes } from '../data';

export default function FloatingQuotes() {
  const rotationClasses = ['-rotate-1 sm:-rotate-2 hover:rotate-0', 'rotate-1 sm:rotate-2 hover:rotate-0', '-rotate-1 hover:rotate-0'];
  const glowClasses = ['glow-card-purple', 'glow-card-yellow', 'glow-card-green'];
  const outlineGlow = [
    'hover:border-brand-purple/50 bg-gradient-to-br from-brand-card to-brand-purple/5',
    'hover:border-brand-yellow/50 bg-gradient-to-br from-brand-card to-brand-yellow/5',
    'hover:border-brand-green/50 bg-gradient-to-br from-brand-card to-brand-green/5',
  ];

  const icons = [
    <TrendingUp size={16} className="text-brand-purple" />,
    <Sparkles size={16} className="text-brand-yellow" />,
    <Heart size={16} className="text-brand-green" />,
  ];

  return (
    <section id="sec-process" className="py-20 md:py-28 relative grid-overlay">
      {/* Absolute scribble designs */}
      <div className="absolute top-10 left-12 w-32 h-32 text-brand-purple/20 hidden md:block select-none pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10,50 Q30,10 50,50 T90,50" />
          <path d="M15,45 Q30,15 50,45 T85,45" strokeDasharray="3,3" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-12 w-40 h-40 text-brand-green/20 hidden md:block select-none pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="50" cy="50" r="30" strokeDasharray="5,5" />
          <path d="M50,10 L50,90 M10,50 L90,50" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow mb-4 font-mono font-medium">
            <Sparkles size={12} className="text-brand-yellow animate-pulse" />
            Ecosystem Validation
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Proof in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-purple to-brand-green">results we drive</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-4 max-w-2xl mx-auto">
            We partner with elite coaches, consultants, and service providers. We don’t just generate generic leads — we install the exact customer-acquisition frameworks and attribution boards that drive seven-figure growth.
          </p>
        </div>

        {/* Tilted Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-6 relative">
          {heroQuotes.map((quote, idx) => (
            <motion.div
              key={quote.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={`relative p-6 sm:p-8 rounded-2xl border border-brand-border/80 transition-all duration-300 group cursor-pointer ${rotationClasses[idx]} ${glowClasses[idx]} ${outlineGlow[idx]}`}
            >
              {/* Highlight ribbon indicator */}
              {quote.metric && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono font-medium text-white/90">
                  {icons[idx]}
                  {quote.metric}
                </div>
              )}

              {/* Quote Mark Decoration */}
              <div className="text-gray-600 mb-4 opacity-50 group-hover:text-brand-yellow group-hover:opacity-100 transition-all duration-300">
                <Quote size={28} className="rotate-180 fill-current" />
              </div>

              {/* Content */}
              <p className="text-sm sm:text-base text-gray-200 font-normal leading-relaxed mb-6 group-hover:text-white transition-colors">
                {quote.quote}
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3 border-t border-brand-border/40 pt-4">
                <div className={`h-9 w-9 rounded-full ${quote.avatarColor} font-bold text-xs flex items-center justify-center font-mono`}>
                  {quote.author.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white group-hover:text-brand-yellow transition-colors">
                    {quote.author}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-medium">
                    {quote.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
