"use client"
import Image from 'next/image';
import TechGrid from '../ui/techGrid';

export default function HeroSection() {
  const scrollToAccess = () => {
    const element = document.getElementById('access');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-velvet-dark">
      {/* Human Element Background */}
      <div className="absolute inset-0 z-0">
        {/* <Image
          src="https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=2064&auto=format&fit=crop"
          alt="Trading environment"
          fill
          className="object-cover opacity-20 grayscale mix-blend-overlay"
          priority
        /> */}
      </div>

      {/* Tech Background Grid */}
      <TechGrid />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Status Bar */}
        <div className="text-xs font-mono text-emerald-500 mb-6 tracking-[0.2em] uppercase fade-in">
          System Status:{' '}
          <span className="text-green-400 animate-pulse">● Online</span>{' '}
          <span className="mx-2">|</span> Latency: 12ms
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight fade-in font-mono tracking-tighter">
          IDENTIFY.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 text-glow">
            VALIDATE.
          </span>
          <br />
          EXECUTE.
        </h1>

        {/* Subheadline */}
        <p
          className="mt-6 max-w-3xl mx-auto text-xl text-emerald-200 fade-in font-light"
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
            className="bg-yellow-600 hover:bg-yellow-500 text-white px-10 py-5 rounded-sm text-lg font-bold transition-all shadow-lg shadow-yellow-900/50 uppercase tracking-widest border border-yellow-400 flex items-center gap-2 group"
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