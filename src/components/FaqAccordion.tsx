import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqsData } from '../data';

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="sec-faqs" className="py-20 md:py-28 relative bg-brand-bg grid-overlay">
      <div className="absolute top-2/3 left-1/3 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow mb-4 font-mono font-medium">
            <HelpCircle size={12} className="text-brand-yellow" />
            Frequently Answered Concerns
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Common <span className="text-brand-yellow">Questions</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Got questions about onboarding, delivery speed, or custom assets? We have laid out everything transparently below.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {faqsData.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border ${
                  isOpen ? 'border-brand-yellow/35 bg-brand-card/70' : 'border-brand-border bg-brand-card/30'
                } transition-all duration-300 overflow-hidden`}
              >
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer hover:bg-white/2 transition-colors duration-300"
                >
                  <span className="font-display font-bold text-sm md:text-base text-white/95 group-hover:text-white leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`h-8 w-8 rounded-full border border-brand-border bg-brand-card-light flex items-center justify-center text-gray-400 group-hover:text-white transition-all duration-300 ${
                      isOpen ? 'rotate-180 border-brand-yellow/40 text-brand-yellow' : ''
                    }`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="border-t border-brand-border/40"
                    >
                      <div className="p-5 md:p-6 text-xs md:text-sm text-gray-400 leading-relaxed font-normal">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
