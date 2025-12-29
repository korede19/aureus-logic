'use client';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'The Heatmaps alone saved me from a bad Gold trade last week. I saw the divergence instantly. Aureus doesn\'t guess; it knows.',
    author: 'James D.',
    role: 'Forex Trader',
    initials: 'JD',
  },
  {
    id: 'testimonial-2',
    quote:
      'I used to stare at charts for 6 hours. Now I launch Aureus, check the "4-Step Validation", and execute in 15 minutes. It gave me my life back.',
    author: 'Sarah L.',
    role: 'Part-Time Trader',
    initials: 'SL',
  },
  {
    id: 'testimonial-3',
    quote:
      'The precision on Geo-Political news impact is scary good. It warned me of volatility before CNN even reported it.',
    author: 'Michael K.',
    role: 'Gold Scalper',
    initials: 'MK',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 border-t border-emerald-100 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-emerald-950 mb-4 serif">
            What The <span className="gold-text">Inner Circle</span> Is Saying
          </h2>
          <p className="text-emerald-700">
            Real feedback from traders using the Aureus Advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="glass-panel p-6 rounded-lg border border-white/60 relative hover:border-white/80 transition-colors"
            >
              <div className="text-4xl text-emerald-200 absolute top-4 left-4 serif">
                &quot;
              </div>

              <p className="text-emerald-800 italic mb-6 relative z-10 pt-4">
                &quot;{testimonial.quote}&quot;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-800 font-bold shadow-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="text-emerald-950 font-bold text-sm">
                    {testimonial.author}
                  </div>
                  <div className="text-yellow-600 text-[10px] uppercase">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}