interface PricingCardProps {
  badge?: string | null;
  title: string;
  subtitle: string;
  features: string[];
  price: string;
  stripeLink: string;
  isPremium: boolean;
}

export default function PricingCard({
  badge,
  title,
  subtitle,
  features,
  price,
  stripeLink,
  isPremium,
}: PricingCardProps) {
  return (
    <div
      className={`${
        isPremium
          ? 'glass-panel border-yellow-500/50'
          : 'glass-panel-dark border-emerald-800'
      } p-8 rounded-lg border transform hover:scale-105 transition-transform duration-300 flex flex-col relative overflow-hidden`}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-0 right-0 bg-yellow-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl">
          {badge}
        </div>
      )}

      {/* Header */}
      <div
        className={`text-sm ${
          isPremium ? 'text-yellow-500' : 'text-emerald-400'
        } uppercase tracking-widest mb-2 font-bold`}
      >
        {title}
      </div>
      <h3 className="text-3xl font-bold text-white mb-6">{subtitle}</h3>

      {/* Features */}
      <ul className="text-left space-y-4 mb-8 text-emerald-200 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <span className="text-yellow-400">✓</span> {feature}
          </li>
        ))}
        {/* Spacer for alignment */}
        {features.length < 4 && (
          <li className="flex items-center gap-3 opacity-0">
            <span className="text-transparent">.</span>
          </li>
        )}
      </ul>

      {/* CTA */}
      <div className="mt-auto">
        <a
          href={stripeLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`block w-full ${
            isPremium
              ? 'bg-yellow-600 hover:bg-yellow-500 shadow-lg shadow-yellow-900/40'
              : 'bg-emerald-900 hover:bg-emerald-800 border border-emerald-600'
          } text-white py-4 rounded font-bold uppercase tracking-widest transition-all`}
        >
          Apply For Access
        </a>
        <p className="text-xs text-emerald-500 mt-4">
          Limited licenses available per cohort to maintain server latency.
        </p>
      </div>
    </div>
  );
}