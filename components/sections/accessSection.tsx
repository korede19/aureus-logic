'use client';

import PricingCardLight from "./pricingCard";

const pricingPlans = [
  {
    id: 'mentorship',
    badge: 'Best Value',
    title: 'The Mentorship Bundle',
    subtitle: 'Academy + Aureus Logic Trading Tool',
    features: [
      'Academy Access (4 Weeks)',
      'Aureus Logic Software License',
      'Daily Live "War Room" Trading',
      '1-2-1 Onboarding',
    ],
    price: '£299',
    stripeLink: 'https://www.capitalmarketsacademy.com',
    isPremium: true,
  },
  {
    id: 'standalone',
    badge: null,
    title: 'Execution Only',
    subtitle: 'Aureus Logic Trading Tool',
    features: [
      'Aureus Logic Software License',
      'Daily Live "War Room" Trading',
      '1-2-1 Onboarding',
    ],
    price: '£99',
    stripeLink: 'https://www.capitalmarketsacademy.com',
    isPremium: false,
  },
];

export default function AccessSection() {
  return (
    <section id="access" className="py-20 bg-emerald-900 relative overflow-hidden text-white">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-800/40 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 serif">
          Secure Your <span className="text-yellow-400">Unfair Advantage</span>
        </h2>
        <p className="text-xl text-emerald-100 mb-10">
          Aureus Logic is not sold publicly. It is exclusively available via
          application to ensure we maintain our server latency and community
          standards.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {pricingPlans.map((plan) => (
            <PricingCardLight key={plan.id} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
