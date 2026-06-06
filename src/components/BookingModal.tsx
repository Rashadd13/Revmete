import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: string;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal body */}
        <motion.div
          id="booking-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl h-[85vh] sm:h-[80vh] overflow-hidden rounded-3xl border border-brand-border bg-[#02080d] text-white shadow-2xl backdrop-blur-xl flex flex-col"
        >
          {/* Header indicator bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-brand-yellow via-brand-purple to-brand-green shrink-0" />

          {/* Header element */}
          <div className="p-4 sm:p-5 border-b border-brand-border flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-yellow/10 text-brand-yellow">
                <Sparkles size={16} />
              </span>
              <div>
                <h3 className="font-display font-black text-sm sm:text-base leading-none text-white">
                  Schedule Your Pipeline Diagnostics
                </h3>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mt-1">
                  Private Growth Audit & Infrastructure Strategy — revmete.
                </span>
              </div>
            </div>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <X size={18} />
            </button>
          </div>

          {/* Embedded Calendly Frame */}
          <div className="flex-1 w-full bg-[#02080d] overflow-hidden relative">
            <iframe
              src="https://calendly.com/revmete-/30min?embed_domain=ais-dev&embed_type=Inline&background_color=02080d&text_color=ffffff&primary_color=fbaa19"
              width="100%"
              height="100%"
              className="border-0 w-full h-full min-h-[450px]"
              title="revmete. Calendly Scheduler"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
