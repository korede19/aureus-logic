export interface PricingPlan {
  id: string;
  badge?: string | null;
  title: string;
  subtitle: string;
  features: string[];
  price: string;
  stripeLink: string;
  isPremium: boolean;
}

export interface MarketStat {
  label: string;
  value: string;
  color: string;
}

export interface IntelligenceCheck {
  id: string;
  label: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}