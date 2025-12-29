'use client';

import HeatmapChart from "./heatMapChart";


const marketStats = [
  {
    label: 'Strongest',
    value: 'GBP',
    color: 'text-green-400',
  },
  {
    label: 'Weakest',
    value: 'JPY',
    color: 'text-red-400',
  },
  {
    label: 'Oppty',
    value: 'GBPJPY Buy',
    color: 'text-yellow-400',
  },
  {
    label: 'Volatility',
    value: 'High',
    color: 'text-white',
  },
];

export default function HeatmapsSection() {
  return (
    <section id="heatmaps" className="py-20 bg-velvet-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 serif">
            Real-Time{' '}
            <span className="gold-text">Institutional Heatmaps</span>
          </h2>
          <p className="text-emerald-200">
            See where the money is flowing instantly. Don&apos;t fight the banks;
            follow them.
          </p>
        </div>

        {/* Heatmap Visualization */}
        <div className="glass-panel p-6 rounded-lg border-emerald-700">
          <div className="w-full" style={{ height: '400px' }}>
            <HeatmapChart />
          </div>

          {/* Market Stats Grid */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {marketStats.map((stat, index) => (
              <div
                key={index}
                className="p-3 bg-emerald-900/50 rounded border border-emerald-700"
              >
                <div className="text-xs text-emerald-400 uppercase">
                  {stat.label}
                </div>
                <div className={`text-xl font-bold ${stat.color}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}