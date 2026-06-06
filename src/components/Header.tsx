import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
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

  const navItems = [
    { label: 'Infrastructure', id: 'sec-solutions' },
    { label: 'Case Studies', id: 'sec-case-studies' },
    { label: 'Partner Models', id: 'sec-work' },
    { label: 'Testimonials', id: 'sec-testimonials' },
    { label: 'FAQs', id: 'sec-faqs' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-brand-bg/95 backdrop-blur-md border-brand-border py-4'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="font-display font-black text-xl md:text-2xl tracking-tight text-white transition-all flex items-center select-none">
            rev<span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-brand-yellow to-[#f59e0b]">mete</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-semibold tracking-wide text-gray-400 hover:text-white transition-colors relative cursor-pointer group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            id="nav-calendly-btn"
            href="https://calendly.com/revmete-/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-brand-yellow text-brand-bg rounded-full hover:bg-white hover:text-brand-bg hover:scale-[1.03] transition-all cursor-pointer shadow-lg shadow-brand-yellow/10 flex items-center gap-1.5"
          >
            Book Call
            <ArrowUpRight size={14} className="stroke-[3]" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          id="mobile-menu-trigger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center text-gray-300 hover:text-white p-1.5 hover:bg-white/5 rounded-lg border border-transparent hover:border-brand-border transition-all"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-dropdown-menu"
          className="md:hidden absolute top-full left-0 right-0 bg-brand-card border-b border-brand-border py-6 px-4 space-y-4 shadow-2xl backdrop-blur-md"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-base font-semibold text-gray-300 hover:text-brand-yellow transition-colors py-2 px-2 border-l border-transparent hover:border-brand-yellow pl-4"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://calendly.com/revmete-/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 bg-brand-yellow text-brand-bg font-extrabold text-sm rounded-xl hover:bg-white transition-all uppercase tracking-wider block"
            >
              Book Discovery Session
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
