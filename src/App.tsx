import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Award,
  ArrowRight,
  Check,
  Compass,
  FileText,
  Users,
  Database,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';

import Header from './components/Header';
import TestimonialsMarquee from './components/TestimonialsMarquee';
import FloatingQuotes from './components/FloatingQuotes';
import GrowthSystems from './components/GrowthSystems';
import CaseStudiesSection from './components/CaseStudiesSection';
import RepurposingFlywheel from './components/RepurposingFlywheel';
import PricingSection from './components/PricingSection';
import FaqAccordion from './components/FaqAccordion';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

import { statsData, problemSolvers, clientTestimonials } from './data';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlanInModal, setSelectedPlanInModal] = useState('tier-partner');

  const triggerBookingModal = (planName: string = 'tier-partner') => {
    setSelectedPlanInModal(planName);
    setModalOpen(true);
  };

  const statsIcons: { [key: string]: React.ReactNode } = {
    Sparkles: <Sparkles size={22} className="text-brand-yellow fill-brand-yellow/10" />,
    Award: <Award size={22} className="text-brand-purple" />,
    TrendingUp: <TrendingUp size={22} className="text-brand-green" />,
  };

  const teamIcons: { [key: string]: React.ComponentType<{ size: number; className?: string }> } = {
    Compass: Compass,
    FileText: FileText,
    Database: Database,
    TrendingUp: TrendingUp,
    Users: Users,
    Award: Award,
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-gray-100 selection:bg-brand-yellow selection:text-brand-bg antialiased">
      
      {/* Background radial spotlight flare glow */}
      <div className="absolute top-0 left-0 right-0 h-[800px] pointer-events-none radial-beam-hero z-0" />

      {/* Main Header / Navigation */}
      <Header onContactClick={() => triggerBookingModal('tier-partner')} />

      {/* Hero Section */}
      <section id="hero-section" className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden z-10 grid-overlay">
        
        {/* Decorative subtle ring */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 h-[350px] w-[350px] md:h-[500px] md:w-[500px] rounded-full border border-brand-border/10 border-dashed pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-border bg-brand-card/70 text-xs font-semibold tracking-wider text-brand-yellow hover:border-brand-yellow/30 transition-all cursor-pointer select-none mb-6"
            onClick={() => triggerBookingModal('tier-partner')}
          >
            <Sparkles size={12} className="fill-brand-yellow animate-spin" style={{ animationDuration: '3s' }} />
            The Venture Scale Infrastructure
            <ArrowRight size={12} className="text-white" />
          </motion.div>

          {/* Prime core headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="font-display text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.08] max-w-6xl mx-auto"
          >
            The growth infrastructure behind the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-amber">brands</span>{' '}
            scaling from <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-brand-purple to-brand-green">6 to 7 figures.</span>
          </motion.h1>

          {/* Subtext description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-sm md:text-lg text-gray-400 mt-6 leading-relaxed max-w-3xl mx-auto font-normal font-sans"
          >
            We install end-to-end performance-driven customer systems, pre-vetted warm setter blueprints, high-intent assets, and customized CRM pipeline tracking for professional coaches, consultants, and B2B service firms.
          </motion.p>

          {/* Main call to actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="hero-apply-btn"
              onClick={() => triggerBookingModal('tier-partner')}
              className="w-full sm:w-auto px-8 py-4 bg-brand-yellow text-brand-bg font-extrabold text-sm rounded-full hover:bg-white hover:scale-[1.03] hover:shadow-2xl hover:shadow-brand-yellow/15 transition-all text-center cursor-pointer shadow-lg shadow-brand-yellow/5"
            >
              Apply to Work With Us
            </button>
            <a
              href="#sec-solutions"
              className="w-full sm:w-auto px-6 py-3.5 border border-brand-border text-gray-300 hover:text-white rounded-full text-sm font-semibold hover:bg-white/5 hover:border-brand-yellow transition-all text-center cursor-pointer"
            >
              Explore Infrastructure
            </a>
          </motion.div>

          {/* Stat indicators grid underneath */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left"
          >
            {statsData.map((stat) => (
              <div
                key={stat.id}
                className="flex items-start gap-4 p-5 rounded-2xl border border-brand-border/80 bg-brand-card/40 backdrop-blur-sm shadow-xl"
              >
                <div className="h-11 w-11 rounded-xl bg-brand-card-light flex items-center justify-center border border-brand-border">
                  {statsIcons[stat.iconName]}
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                    {stat.value}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium tracking-wide mt-0.5">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Infinite scrolling brands row */}
      <TestimonialsMarquee />

      {/* Reviews, quotes & validation metrics */}
      <FloatingQuotes />

      {/* Structured Content Systems Section */}
      <GrowthSystems />

      {/* Case Studies replacing widescreen long-form section */}
      <CaseStudiesSection />

      {/* Multi-platform Repurposing Diagram Flywheel */}
      <RepurposingFlywheel />

      {/* Alliance Options Selector instead of Pricing table */}
      <PricingSection onPlanSelect={triggerBookingModal} />

      {/* Problems we solve / Role structure grids */}
      <section id="solutions-roles-section" className="py-20 md:py-28 bg-[#020508] relative grid-overlay border-y border-brand-border/40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
            <span className="text-[10px] font-mono tracking-widest text-[#718294] uppercase block mb-2 font-bold">THE REVOLUTIONARY INFRASTRUCTURE</span>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Operational Cylinders <span className="text-brand-yellow">We Solve</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-400 mt-3 font-normal max-w-lg mx-auto">
              We configure your custom client acquisition layers. You focus fully on delivering elite consulting outcomes.
            </p>
          </div>

          {/* Hexagonal / Squircle Grid cards of problem solvers */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
            {problemSolvers.map((solver) => {
              const IconComp = teamIcons[solver.iconName] || Compass;

              return (
                <div
                  key={solver.id}
                  className="rounded-2xl border border-brand-border bg-brand-card p-5 text-center flex flex-col items-center justify-center hover:border-brand-yellow/30 hover:scale-[1.03] transition-all duration-300 shadow-lg"
                >
                  <div className={`h-11 w-11 rounded-full border flex items-center justify-center mb-4 ${solver.colorClass}`}>
                    <IconComp size={20} />
                  </div>
                  <h4 className="font-display font-extrabold text-xs text-white">
                    {solver.role}
                  </h4>
                  <span className="text-[9.5px] font-mono text-gray-500 tracking-wider uppercase block mt-1">
                    DEPLOYED OS
                  </span>
                </div>
              );
            })}
          </div>

          {/* The Goal section panel */}
          <div className="rounded-2xl border border-brand-border/80 bg-brand-card-light/25 p-6 md:p-10">
            <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-16">
              
              <div className="md:w-1/3 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand-yellow animate-ping" />
                <h3 className="font-display font-black text-2xl text-white">
                  The Objective
                </h3>
              </div>

              <div className="md:w-2/3 space-y-4">
                <h4 className="font-display font-bold text-lg text-brand-yellow leading-snug">
                  We become your completely integrated Growth Office.
                </h4>
                <p className="text-xs md:text-sm text-gray-400 font-normal leading-relaxed">
                  We maintain a select high-trust roster of less than 25 active coaching, consulting, and service empires. We integrate cleanly into your existing workflows, establishing 100% transparent dashboards and deploying pre-vetted human setters to build stable seven-figure futures.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Full Bento Client Testimonial Boards */}
      <section id="sec-testimonials" className="py-20 md:py-28 relative bg-[#02070c]">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow mb-4 font-mono font-medium">
              <Award size={12} className="text-brand-yellow" />
              Elite Reviews
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Client <span className="text-brand-yellow">Assurances</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 mt-4 font-normal">
              Direct statements from high-budget consultants and operators we scale weekly.
            </p>
          </div>

          {/* Bento dynamic grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {clientTestimonials.map((review) => (
              <div
                key={review.id}
                className="break-inside-avoid relative p-6 rounded-2xl border border-brand-border hover:border-brand-yellow/30 bg-brand-card/70 transition-all duration-300 flex flex-col justify-between shadow-xl cursor-default hover:bg-brand-card"
              >
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-normal mb-6">
                  {review.quote}
                </p>

                <div className="flex items-center gap-3 border-t border-brand-border/40 pt-4">
                  <div className={`h-8 w-8 rounded-full ${review.avatarColor} font-bold text-xs flex items-center justify-center font-mono`}>
                    {review.author.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h5 className="font-display font-semibold text-xs text-white">
                      {review.author}
                    </h5>
                    <p className="text-[10.5px] text-gray-500 font-medium">
                      {review.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call description card CTA */}
          <div className="mt-16 text-center">
            <button
              id="testimonials-apply-cta-btn"
              onClick={() => triggerBookingModal('tier-partner')}
              className="px-8 py-4 bg-brand-yellow text-brand-bg font-extrabold text-xs rounded-full hover:bg-white hover:scale-[1.03] hover:shadow-2xl hover:shadow-brand-yellow/15 transition-all text-center cursor-pointer shadow-lg outline-none"
            >
              Book a Pipeline Discovery Session
            </button>
          </div>

        </div>
      </section>

      {/* Accordion list FAQ sections */}
      <FaqAccordion />

      {/* Interactive Footer element */}
      <Footer />

      {/* Secure booking application wizard dialog overlay */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialPlan={selectedPlanInModal}
      />

    </div>
  );
}
