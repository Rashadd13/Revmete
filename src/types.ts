export interface Stat {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface ClientQuote {
  id: string;
  quote: string;
  author: string;
  title: string;
  metric?: string;
  avatarColor: string;
  accentColor: string;
}

export interface GrowthComponent {
  id: string;
  title: string;
  image: string;
  tag: string;
  description: string;
  metrics: string;
  features: string[];
}

export interface InfrastructureTier {
  id: string;
  title: string;
  tagline: string;
  description: string;
  investmentModel: string;
  features: string[];
  isPopular?: boolean;
  accentColor: string;
}

export interface ProblemSolver {
  id: string;
  role: string;
  iconName: string;
  colorClass: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
