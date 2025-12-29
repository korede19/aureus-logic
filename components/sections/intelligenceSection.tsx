'use client';

import TerminalSimulator from "./terminalSimulator";

const intelligenceChecks = [
  { id: '01', label: 'Instruments Strength (Heatmaps)' },
  { id: '02', label: 'Higher Timeframe Structure' },
  { id: '03', label: 'Institutional Volume Zones' },
  { id: '04', label: 'Live News & Geo Political News' },
];

export default function IntelligenceSection() {
  return (
    <section
      id="intelligence"
      className="py-20 bg-[#011c16] border-y border-emerald-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6 serif">
              The Difference Between <br />
              <span className="gold-text">Algorithms & Agents</span>
            </h2>
            <div className="space-y-6 text-emerald-200">
              <p>
                Standard trading bots are <strong>reactive</strong>. They see a
                moving average cross and blindly fire a signal. They cannot see
                context.
              </p>
              <p>
                <strong>Aureus Logic is Agentic.</strong> It mimics the human
                brain of a master trader. Before suggesting a setup, it
                autonomously checks:
              </p>
              <ul className="space-y-4 mt-4 font-mono text-sm text-emerald-100">
                {intelligenceChecks.map((check) => (
                  <li
                    key={check.id}
                    className="flex items-center gap-3 p-3 bg-emerald-900/30 border border-emerald-800 rounded"
                  >
                    <span className="text-yellow-400">{check.id}.</span>{' '}
                    {check.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Terminal Simulator */}
          <TerminalSimulator />
        </div>
      </div>
    </section>
  );
}