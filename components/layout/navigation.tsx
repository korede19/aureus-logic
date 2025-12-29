'use client';

import { useState } from 'react';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className="fixed w-full z-50 glass-panel border-b border-emerald-800"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold serif tracking-wider text-white">
              AUREUS LOGIC<span className="gold-text">_</span>
            </span>
            <span className="hidden md:block px-2 py-0.5 rounded bg-emerald-900 border border-emerald-700 text-[10px] text-emerald-400 font-mono tracking-widest uppercase">
              Agentic AI v2.0
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('intelligence')}
                className="hover:text-yellow-400 transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Intelligence
              </button>
              <button
                onClick={() => scrollToSection('heatmaps')}
                className="hover:text-yellow-400 transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Live Heatmaps
              </button>
              <a
                href="https://www.capitalmarketsacademy.com"
                className="text-emerald-400 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Return to Academy ↗
              </a>
              <button
                onClick={() => scrollToSection('access')}
                className="bg-yellow-600 hover:bg-yellow-500 text-white px-5 py-2 rounded-sm text-sm font-bold transition-all uppercase tracking-wide border border-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.3)]"
              >
                Launch Terminal
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-yellow-400 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-emerald-800 mt-2">
            <div className="flex flex-col space-y-2 pt-4">
              <button
                onClick={() => scrollToSection('intelligence')}
                className="text-left hover:text-yellow-400 transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Intelligence
              </button>
              <button
                onClick={() => scrollToSection('heatmaps')}
                className="text-left hover:text-yellow-400 transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Live Heatmaps
              </button>
              <a
                href="https://www.capitalmarketsacademy.com"
                className="text-emerald-400 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Return to Academy ↗
              </a>
              <button
                onClick={() => scrollToSection('access')}
                className="bg-yellow-600 hover:bg-yellow-500 text-white px-5 py-2 rounded-sm text-sm font-bold transition-all uppercase tracking-wide text-center mt-2"
              >
                Launch Terminal
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}