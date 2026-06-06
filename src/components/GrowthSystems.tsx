import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  FileText,
  Database,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Activity,
  Zap,
  CheckCircle,
  MessageSquare,
  Workflow
} from 'lucide-react';
import { growthComponents } from '../data';

export default function GrowthSystems() {
  const [activeId, setActiveId] = useState<string>('gc-1');
  const [simulationActive, setSimulationActive] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [simLeads, setSimLeads] = useState<any[]>([]);
  const simTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Growth Component Icons
  const icons: { [key: string]: React.ReactNode } = {
    'gc-1': <FileText className="text-brand-purple" size={20} />,
    'gc-2': <MessageSquare className="text-brand-yellow" size={20} />,
    'gc-3': <TrendingUp className="text-brand-green" size={20} />,
    'gc-4': <Database className="text-indigo-400" size={20} />,
  };

  const simSteps = [
    { title: 'Cold Ad Click / Opt-in', desc: 'High-intent visitor lands on Lander from Meta Ads', status: 'traffic' },
    { title: '8-min VSL Indoctrination', desc: 'Visitor watches VSL, 84% completion qualifies them', status: 'nurture' },
    { title: 'Interactive Qualifier Triage', desc: 'Answers questions, classified as High Budget', status: 'qualification' },
    { title: 'Inbox Setter Outreach', desc: 'Dedicated setter triggers personalized SMS playbook', status: 'setter' },
    { title: 'Calendar Scheduled', desc: 'CRM schedules 30min slot on Calendly automatically', status: 'calendly' },
    { title: 'Attributed Deal Won', desc: '$12,000 Consulting Package attributed & closed', status: 'closed' }
  ];

  useEffect(() => {
    if (simulationActive) {
      setSimStep(0);
      setSimLeads([
        { id: 1, name: 'Lead #3902 (Founder, $65k/mo)', step: 0, time: 'Just now' }
      ]);
      runSimulationCycle();
    } else {
      if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
      setSimStep(0);
      setSimLeads([]);
    }
    return () => {
      if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
    };
  }, [simulationActive]);

  const runSimulationCycle = () => {
    simTimeoutRef.current = setTimeout(() => {
      setSimStep((prev) => {
        const next = prev + 1;
        if (next >= simSteps.length) {
          // Loop and add another lead
          setSimLeads((leads) => [
            {
              id: Date.now(),
              name: `Lead #${Math.floor(1000 + Math.random() * 9000)} (Coach, $80k/mo)`,
              step: 0,
              time: 'Just now'
            },
            ...leads.slice(0, 1)
          ]);
          return 0;
        }
        setSimLeads((leads) =>
          leads.map((l, idx) => (idx === 0 ? { ...l, step: next } : l))
        );
        return next;
      });
      runSimulationCycle();
    }, 2800);
  };

  const selectedComponent = growthComponents.find((c) => c.id === activeId) || growthComponents[0];

  return (
    <section id="sec-solutions" className="py-20 md:py-28 relative bg-[#02070b]">
      {/* Background glow shadow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border bg-brand-card-light/40 text-xs text-brand-yellow mb-4 font-mono font-medium">
              <Zap size={12} className="text-brand-yellow animate-pulse" />
              Growth Engineering
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Performance Systems, <span className="text-brand-yellow">Architected</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 mt-4 leading-relaxed max-w-xl">
              We replace unstable, manual tactics with an automated, end-to-end customer-acquisition infrastructure that functions predictably 24/7.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSimulationActive(!simulationActive)}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                simulationActive
                  ? 'bg-brand-green/10 text-brand-green border-brand-green/30 shadow-[0_0_20px_rgba(34,197,94,0.1)]'
                  : 'bg-brand-card-light border-brand-border hover:border-brand-yellow text-gray-300 hover:text-brand-yellow'
              }`}
            >
              <Activity size={14} className={simulationActive ? 'animate-bounce text-brand-green' : ''} />
              <span>{simulationActive ? 'Pipeline Simulation: Active' : 'Start Performance Simulation'}</span>
            </button>
          </div>
        </div>

        {/* Major Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: List select block */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1">
              THE FOUR INFRASTRUCTURE CYLINDERS
            </span>
            {growthComponents.map((component) => {
              const isActive = component.id === activeId;
              return (
                <button
                  key={component.id}
                  onClick={() => setActiveId(component.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer group ${
                    isActive
                      ? 'border-brand-yellow bg-[#07131e] shadow-lg shadow-brand-yellow/5'
                      : 'border-brand-border bg-brand-card/40 hover:border-brand-border-hover'
                  }`}
                >
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center border ${
                    isActive ? 'border-brand-yellow/30 bg-brand-yellow/10' : 'border-brand-border bg-brand-card-light'
                  }`}>
                    {icons[component.id]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-brand-yellow">
                        {component.tag}
                      </span>
                      <span className="text-[10px] font-mono font-semibold text-gray-500">
                        {component.metrics}
                      </span>
                    </div>
                    <h4 className="font-display font-extrabold text-sm text-white mt-1 group-hover:text-brand-yellow transition-colors">
                      {component.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed truncate max-w-sm">
                      {component.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Detail Display / Simulated data visualizer */}
          <div className="lg:col-span-7 bg-[#040e15] border border-brand-border rounded-3xl p-6 sm:p-8 relative overflow-hidden min-h-[500px] flex flex-col justify-between shadow-2xl">
            
            <AnimatePresence mode="wait">
              {!simulationActive ? (
                /* Static Detail Card View */
                <motion.div
                  key="static"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex justify-between items-start border-b border-brand-border/40 pb-5 mb-5">
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#66829a] uppercase block">
                          SYSTEM MODULE
                        </span>
                        <h3 className="font-display font-black text-xl md:text-2xl text-white mt-0.5">
                          {selectedComponent.title}
                        </h3>
                      </div>
                      <div className="px-3 py-1 bg-brand-yellow/10 border border-brand-yellow/30 text-[10px] font-mono font-bold text-brand-yellow uppercase rounded">
                        {selectedComponent.metrics}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed min-h-[50px]">
                      {selectedComponent.description}
                    </p>

                    <div className="mt-6 space-y-3">
                      <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block">
                        KEY DELIVERABLES INSTALLED
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedComponent.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs text-gray-300 bg-[#061622] p-2.5 border border-brand-border/70 rounded-xl">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow animate-pulse" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Aesthetic Component Image showcase */}
                  <div className="mt-8 rounded-2xl overflow-hidden border border-brand-border h-48 relative group">
                    <img
                      src={selectedComponent.image}
                      alt={selectedComponent.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover brightness-75 group-hover:scale-102 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                      <div className="flex items-center gap-2">
                        <Workflow size={14} className="text-brand-yellow animate-spin" style={{ animationDuration: '6s' }} />
                        <span className="text-[10px] font-mono text-gray-300 uppercase tracking-wider">Fully Customized Integration Suite</span>
                      </div>
                    </div>
                  </div>

                </motion.div>
              ) : (
                /* Dynamic Performance Simulation View */
                <motion.div
                  key="sim"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex flex-col justify-between h-full w-full"
                >
                  <div>
                    <div className="flex justify-between items-center border-b border-brand-border/40 pb-4 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-brand-green animate-ping" />
                        <span className="text-[10px] font-mono tracking-widest text-brand-green uppercase font-bold">
                          LIVE ACQUISITION PIPE SIMULATOR
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-500">
                        ATTRIBUTION: 100% ACCURATE
                      </span>
                    </div>

                    <div className="bg-[#051119] border border-brand-border p-4 rounded-xl mb-6">
                      {simLeads.map((lead) => (
                        <div key={lead.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="px-2 py-0.5 rounded bg-brand-yellow/10 border border-brand-yellow/20 text-brand-yellow font-mono text-[9px]">
                              ACTIVE PROSPECT
                            </div>
                            <span className="text-white font-bold">{lead.name}</span>
                          </div>
                          <span className="text-gray-400 font-mono text-[10px]">
                            State: <span className="text-brand-green font-bold">{simSteps[lead.step]?.title}</span>
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Mapping Pipeline progress timeline */}
                    <div className="space-y-4">
                      <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1">
                        PIPELINE PROGRESSION STEPS
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {simSteps.map((step, idx) => {
                          const isCompleted = idx < simStep;
                          const isCurrent = idx === simStep;
                          return (
                            <div
                              key={idx}
                              className={`p-3 rounded-xl border transition-all duration-300 relative ${
                                isCurrent
                                  ? 'border-brand-yellow bg-brand-yellow/5 shadow-[0_0_15px_rgba(251,170,25,0.05)]'
                                  : isCompleted
                                  ? 'border-brand-green/30 bg-brand-green/5'
                                  : 'border-brand-border bg-brand-card/25 opacity-40'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[9px] font-mono font-bold tracking-tight ${
                                  isCurrent ? 'text-brand-yellow' : isCompleted ? 'text-brand-green' : 'text-gray-500'
                                }`}>
                                  STEP 0{idx + 1}
                                </span>
                                {isCompleted && <CheckCircle size={10} className="text-brand-green" />}
                                {isCurrent && (
                                  <div className="flex gap-0.5 items-end h-2">
                                    <span className="w-0.5 bg-brand-yellow rounded-full animate-pulse h-1.5" />
                                    <span className="w-0.5 bg-brand-yellow rounded-full animate-pulse h-2.5 delay-75" />
                                    <span className="w-0.5 bg-brand-yellow rounded-full animate-pulse h-1 delay-150" />
                                  </div>
                                )}
                              </div>
                              <h5 className="font-display font-extrabold text-[11px] text-white leading-tight">
                                {step.title}
                              </h5>
                              <p className="text-[9px] text-gray-400 leading-snug mt-1 font-sans">
                                {step.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* CTA link helper inside visualizer */}
                  <div className="mt-8 pt-4 border-t border-brand-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-center sm:text-left text-[11px] text-gray-500 leading-relaxed font-normal max-w-sm">
                      We replicate this complete system internally for your consultancy, generating fully pre-qualified B2B calendars directly.
                    </p>
                    <a
                      href="https://calendly.com/revmete-/30min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-brand-green/10 border border-brand-green/30 text-brand-green hover:bg-brand-green hover:text-white rounded-full text-[10px] font-mono uppercase font-bold tracking-wider transition-all flex items-center gap-1 shrink-0"
                    >
                      Book Free Mapping Audit
                      <ArrowRight size={10} />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
