'use client';

import BackgroundWatermarks from "../ui/backgroundWatermark";

export default function HeroSection() {
  const scrollToAccess = () => {
    const element = document.getElementById('access');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Watermarks */}
      <BackgroundWatermarks />

      {/* Tech Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Status Bar */}
        <div className="text-xs font-mono text-emerald-700 mb-6 tracking-[0.2em] uppercase fade-in inline-block px-4 py-1 rounded-full bg-white/40 border border-emerald-100 backdrop-blur-sm shadow-sm">
          System Status:{' '}
          <span className="text-emerald-600 animate-pulse">● Online</span>{' '}
          <span className="mx-2">|</span> Latency: 12ms
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-emerald-950 mb-6 leading-tight fade-in font-mono tracking-tighter drop-shadow-sm">
          IDENTIFY.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-600">
            VALIDATE.
          </span>
          <br />
          EXECUTE.
        </h1>

        {/* Subheadline */}
        <p
          className="mt-6 max-w-3xl mx-auto text-xl text-emerald-800 fade-in font-light"
          style={{ animationDelay: '0.2s' }}
        >
          This is an <strong>Advanced Agentic AI</strong>, trained on over 10,000
          trades, technical analysis news and Geo-political news, it prioritises
          &quot;Capital Preservation&quot; in Milliseconds and is light years more
          advanced than any Trading bot.
        </p>

        {/* CTA Button */}
        <div
          className="mt-12 flex justify-center gap-4 fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          <button
            onClick={scrollToAccess}
            className="bg-emerald-900 hover:bg-emerald-800 text-white px-10 py-5 rounded-sm text-lg font-bold transition-all shadow-xl shadow-emerald-900/20 uppercase tracking-widest border border-emerald-800 flex items-center gap-2 group"
          >
            <span>Get Access</span>
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}