import React from 'react';
import { Twitter, Instagram, Linkedin, Youtube, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  const menuItems = [
    { label: 'Infrastructure', id: 'sec-solutions' },
    { label: 'Case Studies', id: 'sec-case-studies' },
    { label: 'Partner Models', id: 'sec-work' },
    { label: 'Testimonials', id: 'sec-testimonials' },
    { label: 'FAQs', id: 'sec-faqs' },
  ];

  return (
    <footer id="main-footer" className="bg-[#020508] border-t border-brand-border/60 py-16 relative overflow-hidden radial-beam-footer">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Top Sector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 border-b border-brand-border/40 gap-8">
          <div>
            <div className="flex items-center gap-2 group cursor-pointer mb-3 select-none" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="font-display font-black text-xl text-white transition-all flex items-center">
                rev<span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-brand-yellow to-[#f59e0b]">mete</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm font-normal leading-relaxed font-sans">
              Performance-driven growth infrastructure, conversational playbooks, and CRM integrations built to scale coaches, consultants, and service providers from six to seven figures.
            </p>
          </div>

          {/* Scrolling Checklist Navigation inside footer */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-xs font-semibold text-gray-400 hover:text-brand-yellow transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Sector */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-8 gap-4">
          <div className="text-[11px] text-gray-500 font-normal">
            &copy; {currentYear} revmete. All rights reserved.
          </div>

          {/* Social connections */}
          <div className="flex items-center gap-4 text-gray-500">
            <a href="#" className="h-8 w-8 border border-brand-border hover:border-brand-yellow hover:text-brand-yellow rounded-full flex items-center justify-center transition-all bg-brand-card/40">
              <Twitter size={14} />
            </a>
            <a href="#" className="h-8 w-8 border border-brand-border hover:border-brand-yellow hover:text-brand-yellow rounded-full flex items-center justify-center transition-all bg-brand-card/40">
              <Instagram size={14} />
            </a>
            <a href="#" className="h-8 w-8 border border-brand-border hover:border-brand-yellow hover:text-brand-yellow rounded-full flex items-center justify-center transition-all bg-brand-card/40">
              <Linkedin size={14} />
            </a>
            <a href="#" className="h-8 w-8 border border-brand-border hover:border-brand-yellow hover:text-brand-yellow rounded-full flex items-center justify-center transition-all bg-brand-card/40">
              <Youtube size={14} />
            </a>
          </div>

          <div className="text-[11px] text-gray-500 flex items-center gap-1 font-mono">
            Made with <Heart size={10} className="fill-brand-purple text-brand-purple" /> by <span className="text-gray-400 font-semibold">Missing Piece Studio</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
