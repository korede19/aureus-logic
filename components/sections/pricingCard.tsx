interface PricingCardLightProps {
  badge?: string | null;
  title: string;
  subtitle: string;
  features: string[];
  isPremium: boolean;
  stripeLink: string;
}

export default function PricingCardLight({
  badge,
  title,
  subtitle,
  features,
  isPremium,
  stripeLink,
}: PricingCardLightProps) {
  return (
    <div
      className={`${
        isPremium
          ? 'glass-panel-dark border-yellow-400/50'
          : 'bg-emerald-800/50 border-emerald-600/50'
      } p-8 rounded-lg border transform hover:scale-105 transition-transform duration-300 flex flex-col relative overflow-hidden ${!isPremium && 'backdrop-blur-sm'}`}
    >
      {badge && (
        <div className="absolute top-0 right-0 bg-yellow-500 text-emerald-950 text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl">
          {badge}
        </div>
      )}

      <div
        className={`text-sm ${
          isPremium ? 'text-yellow-400' : 'text-emerald-400'
        } uppercase tracking-widest mb-2 font-bold`}
      >
        {title}
      </div>
      <h3 className="text-3xl font-bold text-white mb-6">{subtitle}</h3>

      <ul className={`text-left space-y-4 mb-8 ${isPremium ? 'text-emerald-100' : 'text-emerald-200'} flex-grow`}>
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <span className="text-yellow-400">✓</span> {feature}
          </li>
        ))}
        {features.length < 4 && (
          <li className="flex items-center gap-3 opacity-0">
            <span className="text-transparent">.</span>
          </li>
        )}
      </ul>

      <div className="mt-auto">
        <a
          href={stripeLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`block w-full ${
            isPremium
              ? 'bg-yellow-500 hover:bg-yellow-400 text-emerald-950 shadow-lg shadow-yellow-500/30'
              : 'bg-emerald-950 hover:bg-emerald-900 border border-emerald-600'
          } text-white py-4 rounded font-bold uppercase tracking-widest transition-all`}
        >
          Apply For Access
        </a>
        <p className={`text-xs ${isPremium ? 'text-emerald-200' : 'text-emerald-400'} mt-4`}>
          Limited licenses available per cohort to maintain server latency.
        </p>
      </div>
    </div>
  );
}