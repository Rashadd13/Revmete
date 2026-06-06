import { Stat, ClientQuote, GrowthComponent, InfrastructureTier, ProblemSolver, FaqItem } from './types';

export const statsData: Stat[] = [
  {
    id: 'stat-1',
    value: '$48M+',
    label: 'client revenue generated',
    iconName: 'TrendingUp',
  },
  {
    id: 'stat-2',
    value: '100+',
    label: 'growth infrastructures installed',
    iconName: 'Award',
  },
  {
    id: 'stat-3',
    value: '4.8x',
    label: 'average qualified pipeline multiplier',
    iconName: 'Sparkles',
  },
];

export const heroQuotes: ClientQuote[] = [
  {
    id: 'hq-1',
    quote: 'revmete. literally transformed our consulting flow. We scaled from $25k to $140k/month in 90 days. Their automated qualification funnel meant our sales reps only talk to hot, authorized buyers.',
    author: 'Aris Thorne',
    title: 'Founder, Apollo Advisory',
    metric: '6x ROI in 90 Days',
    avatarColor: 'bg-brand-purple/20 text-brand-purple',
    accentColor: 'border-brand-purple/30',
  },
  {
    id: 'hq-2',
    quote: 'By far the best growth architects in the industry. Impeccable scripting of marketing assets, 10/10 technical CRM automation, and a setting ecosystem that runs itself. No more dry months.',
    author: 'Dr. Chelsea Reed',
    title: 'CEO, Reed Peak Coaching',
    metric: '42 Qualified Calls/Mo',
    avatarColor: 'bg-brand-yellow/20 text-brand-yellow',
    accentColor: 'border-brand-yellow/30',
  },
  {
    id: 'hq-3',
    quote: 'Very receptive feedback loops, top-of-market B2B copywriting, and an attribution dashboard that gives us absolute financial clarity. We saved over 15 hours a week in manual coordination.',
    author: 'Marcus Vance',
    title: 'Managing Partner, Vance & Co',
    metric: '100% Attributed Pipeline',
    avatarColor: 'bg-brand-green/20 text-brand-green',
    accentColor: 'border-brand-green/30',
  },
];

export const growthComponents: GrowthComponent[] = [
  {
    id: 'gc-1',
    title: 'The Inbound Nurture Engine',
    tag: 'CONVERSION CAPTIVE',
    description: 'Turn cold clicks into fully indoctrinated buyers. We craft high-intent VSL asset scripts, design interactive qualifiers, and implement automated education sequences.',
    metrics: '84% Engagement Rating',
    features: [
      'Advanced VSL Content Scripting',
      'Targeted Buyer Qualification Forms',
      'Conditional Email Indoctrination',
      'Continuous Drop-off Audience Retargeting',
    ],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'gc-2',
    title: 'Automated Setter Infrastructure',
    tag: 'CONVERSATIONAL SCALE',
    description: 'We construct your outbound playbooks and predictive routing. We help hire, train, and deploy high-performance Appointment Setters who turn inbox conversations into meetings on autopilot.',
    metrics: '3.2x Booking Conversion Rate',
    features: [
      'Custom Scripting & Handle Playbooks',
      'Interactive Setter Performance Boards',
      'Predictive Warm-lead Distribution',
      'Seamless Social Inbox Consolidation',
    ],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'gc-3',
    title: 'Omnipresent Funnel Systems',
    tag: 'PREDICTIVE INGEST',
    description: 'Stop guessing on paid acquisition. We construct low-friction paid marketing architectures on Meta, YouTube, and LinkedIn, generating high-budget leads aligned with your target avatars.',
    metrics: '$1.4M Growth Spend Run',
    features: [
      'Multi-Platform Attribution Pixels',
      'High-Conversion Opt-In Landers',
      'Targeted CRM Lead Injection',
      'Dynamic Audiences Synchronizations',
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'gc-4',
    title: 'CRM & Pipeline Orchestration',
    tag: 'SYSTEM COMPOSURE',
    description: 'Ultimate operational transparency. We integrate your Sales CRM, setup real-time Slack alarms for high-tier prospects, track precise customer acquisition cost, and monitor sales rep pipelines.',
    metrics: '100% Analytical Attribution',
    features: [
      'Instant Lead Notification Triggers',
      'Interactive Sales Metric Dashboard',
      'Clean Automated CRM Deal Routing',
      'Customer Value Cohort Mapping',
    ],
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80',
  },
];

export const caseStudies: GrowthComponent[] = [
  {
    id: 'cs-1',
    title: 'Scaling B2B SaaS Advisory to $145k/Mo',
    tag: 'CONSULTING OUTBOUND',
    description: 'How Apollo Advisory shifted from manual CEO-led outreach to a delegated outbound framework, unlocking highly predictable customer acquisition.',
    metrics: '+$120k Monthly Growth',
    features: [
      'Full setter training blueprint deployed',
      'Dynamic CRM pipeline overhaul',
      'Cold email deliverability system',
    ],
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cs-2',
    title: '7-Figure High-Intent VSL Funnel Blueprint',
    tag: 'COACHING INBOUND',
    description: 'We designed the target high-ticket qualify assets that took Chelsea Reed from fluctuating organic revenues to a steady 7-figure run rate backed by Meta ads.',
    metrics: '43.2% Qualifier Opt-In Rate',
    features: [
      'High-retention VSL copywriting',
      'Interactive micro-survey qualification',
      'Pre-qualified high-budget appointments',
    ],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cs-3',
    title: 'CRM Automation & Lead attribution Overhaul',
    tag: 'B2B SERVICES',
    description: 'Replacing messy spreadsheets with automated CRM routes, real-time Slack lead scoring trigger pings, and unified attribution for a premium marketing agency.',
    metrics: '94 Hours Restored/Mo',
    features: [
      'Omnichannel lead attribution tracking',
      'Automated setter commission reports',
      'Instant hot prospect response systems',
    ],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  },
];

export const infrastructureTiers: InfrastructureTier[] = [
  {
    id: 'tier-core',
    title: 'SYSTEM CORE',
    tagline: 'Custom pipeline baseline.',
    description: 'We construct and configure your baseline client acquisition rails, craft your conversion VSL assets, and set up your core CRM automated pipeline.',
    investmentModel: 'Performance-Driven Setup',
    features: [
      'Tailored VSL Content & Opt-In Landers Design',
      'Custom B2B Copywriting & High-Ticket Angles',
      'Comprehensive Sales CRM & Automation Setup',
      'High-Converting Outbound Setter Scripts & Playbooks',
      'Integrated Attribute Analytics & Profit Board',
      '2 Active Lead-Gen Channels Deployed',
      'Bi-Weekly Alignment & Growth Strategy Audits',
    ],
    accentColor: 'border-brand-purple',
  },
  {
    id: 'tier-partner',
    title: 'PARTNER OS',
    tagline: 'Your complete growth office. Run by us.',
    description: 'Our premier all-in Partnership. We source, train, and manage your Setters, scale multi-channel paid acquisition, and optimize campaigns weekly.',
    investmentModel: 'Strategic Growth Partnership',
    isPopular: true,
    features: [
      'All deliverables featured in SYSTEM CORE',
      'End-To-End Paid Traffic Scale (Meta, YT, LinkedIn)',
      'We Hire, Onboard & Continuously Coach Your Setters',
      'Premium funnels copy & complete campaign designs',
      'Automated Lead Qualification & Triage Systems',
      'Weekly Pipeline Optimization & Conversion Reviews',
      'Direct, continuous growth steering sessions',
    ],
    accentColor: 'border-brand-yellow',
  },
  {
    id: 'tier-enterprise',
    title: 'ENTERPRISE STAGE',
    tagline: 'Unrestricted growth framework scaling.',
    description: 'Bespoke high-end pipeline systems for premium established seven-figure firms requiring enterprise CRM codes, multi-setter recruitment pools, and customized CRM setups.',
    investmentModel: 'Tailored Corporate Retainer',
    features: [
      'All deliverables featured in PARTNER OS',
      'Custom AI Conversational Bots Integrations',
      'Dedicated Multiple Full-Time Outbound Setters Sourced',
      'Custom-Coded High-Performance Lead Software & Apps',
      'Bespoke CRM Workflows (Hubspot/Salesforce Custom code)',
      'Direct 24/7 PM Pipeline Slack channel',
    ],
    accentColor: 'border-brand-green',
  },
];

export const problemSolvers: ProblemSolver[] = [
  { id: 'sol-1', role: 'Growth Strategists', iconName: 'Compass', colorClass: 'text-rose-400 border-rose-950 bg-rose-950/10' },
  { id: 'sol-2', role: 'Funnel Architects', iconName: 'FileText', colorClass: 'text-indigo-400 border-indigo-950 bg-indigo-950/10' },
  { id: 'sol-3', role: 'CRM Engineers', iconName: 'Database', colorClass: 'text-purple-400 border-purple-950 bg-purple-950/10' },
  { id: 'sol-4', role: 'Traffic Scalers', iconName: 'TrendingUp', colorClass: 'text-amber-400 border-amber-950 bg-amber-950/10' },
  { id: 'sol-5', role: 'Setter Coaches', iconName: 'Users', colorClass: 'text-pink-400 border-pink-950 bg-pink-950/10' },
  { id: 'sol-6', role: 'Project Directors', iconName: 'Award', colorClass: 'text-teal-400 border-teal-950 bg-teal-950/10' },
];

export const clientTestimonials: ClientQuote[] = [
  {
    id: 'test-1',
    quote: 'revmete. has been our secret weapon for scaling. In just 4 months, they took our B2B high-ticket advisory package from a erratic $30k/mo to a highly predictable and attributed $120k/mo. The warm-lead setter routing is completely flawless.',
    author: 'Elena Rostova',
    title: 'Founder, Rostova Consulting',
    avatarColor: 'bg-indigo-900 text-indigo-300',
    accentColor: 'border-indigo-500/30',
  },
  {
    id: 'test-2',
    quote: 'Absolutely blown away by the CRM automation and VSL scripting. The team designed our opt-in qualifiers so effectively that we cut out 90% of tire-kickers. Holy f*ck, we are actual believers now!',
    author: 'George Mungula',
    title: 'Founder, Trasharmony.ai',
    avatarColor: 'bg-emerald-900 text-emerald-300',
    accentColor: 'border-emerald-500/30',
  },
  {
    id: 'test-3',
    quote: 'The setters they hired and trained for our high-ticket fitness coach academy scaled our calendar instantly. High communication level, exceptional copy consistency, and full pipeline transparency.',
    author: 'Drew Rogers',
    title: 'Founder, Stableclash Studios',
    avatarColor: 'bg-amber-900 text-amber-300',
    accentColor: 'border-amber-500/30',
  },
  {
    id: 'test-4',
    quote: 'They installed a complete growth engine offline. Their attribution dashboard is the first analytics board where I can actually see the exact lifecycle of our client acqusitions. 10/10 recommendation.',
    author: 'Christian Schute',
    title: '8-Fig Serial Founder & Investor',
    avatarColor: 'bg-pink-900 text-pink-300',
    accentColor: 'border-pink-500/30',
  },
  {
    id: 'test-5',
    quote: 'In just six weeks, revmete. scaled our consulting pipelines organically and with targeted ad placements, securing 4 key mid-market clients directly from our automated triage. High-level execution!',
    author: 'Robin Menezes',
    title: 'Growth Director, Delta Peak',
    avatarColor: 'bg-teal-900 text-teal-300',
    accentColor: 'border-teal-500/30',
  },
  {
    id: 'test-6',
    quote: 'We have seen extraordinary outcomes. The feedback loop is lightning fast and our setter retention has improved tremendously. Truly world class system engineering.',
    author: 'Lewy',
    title: 'Strategy Lead, Arthur Brooks Advisory',
    avatarColor: 'bg-purple-900 text-purple-300',
    accentColor: 'border-purple-500/30',
  },
];

export const faqsData: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who is revmete. built for?',
    answer: 'revmete. is customized exclusively for established coaches, consultants, B2B founders, and agency owners who are currently generating six figures and wish to systematically scale to seven figures and beyond using state-of-the-art inbound/outbound systems, rather than rely on dry sporadic word-of-mouth referrers.',
  },
  {
    id: 'faq-2',
    question: 'What constitutes a performance-driven growth infrastructure?',
    answer: 'It is a complete operational suite consisting of four foundational cylinders: clean paid or organic high-intent traffic sources (funnels), a conversion multiplier asset (VSL/Survey qualifications), an outsourced/invoiced appointment setting system with dedicated setter resources, and a high-fidelity deal attribution Salesforce/Hubspot CRM to optimize conversion rates.',
  },
  {
    id: 'faq-3',
    question: 'How do you structure partnerships? Is there a setup time?',
    answer: 'Due to the deep customization involved in sourcing custom setters, scripting high-ticket assets, and doing full API sync designs, we require an initial 3-month commitment. This gives our strategists, copywriters, and automators the runway to successfully debug your metrics, deploy the setup, and hit optimal scaling volumes. We typically go fully live in under 20 business days.',
  },
];
