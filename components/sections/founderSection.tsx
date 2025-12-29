import Image from 'next/image';

export default function FounderSection() {
  return (
    <section
      id="human"
      className="py-20 bg-velvet-dark border-t border-emerald-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-light rounded-xl p-8 md:p-12 border border-emerald-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Side */}
            <div className="lg:col-span-7">
              <div className="inline-block px-3 py-1 bg-yellow-900/30 border border-yellow-500/30 rounded text-xs text-yellow-500 font-bold mb-6 tracking-widest uppercase">
                From the Architect
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 serif">
                AI Built to Empower,
                <br />
                <span className="italic text-emerald-400">Not Replace.</span>
              </h2>
              <div className="space-y-6 text-emerald-100 text-lg leading-relaxed">
                <p>
                  &quot;I didn&apos;t build Aureus Logic to trade <em>for</em> you. I
                  built it to think <em>with</em> you.&quot;
                </p>
                <p>
                  As a Coach, Forex Trader, and published contributor in{' '}
                  <em>Business Insider</em> and <em>Daily Express Finance</em>, I
                  clearly saw that <strong>Emotional Intelligence</strong>,{' '}
                  <strong>Speed</strong>, and <strong>Accuracy</strong> were missing
                  in smart people who kept losing trades. I saw brilliant traders
                  failing not because they lacked skill, but because they lacked{' '}
                  <strong>speed</strong> and <strong>emotional control</strong>.
                </p>
                <p>
                  Aureus removes the noise. It processes the geopolitics, the volume,
                  and the heatmaps instantly, handing you a validated
                  &quot;Institutional Grade&quot; setup on a silver platter. It allows
                  you to trade with the calm confidence of a CEO, not the anxiety of a
                  gambler.
                </p>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-emerald-800/50">
                  <div className="text-right">
                    <div className="text-white font-bold serif text-xl">
                      Sam Onigbanjo
                    </div>
                    <div className="text-yellow-500 text-xs font-mono tracking-wider">
                      FOUNDER, CAPITAL MARKETS ACADEMY
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="lg:col-span-5 relative">
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>

              {/* Portrait */}
              <div className="relative rounded-lg overflow-hidden border border-emerald-700 shadow-2xl">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/assets/image.jpg"
                    alt="Sam Onigbanjo - Founder"
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                  <p className="text-xs text-emerald-400 font-mono text-center">
                    AUTHENTICATED MENTOR ID: CMA-001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}