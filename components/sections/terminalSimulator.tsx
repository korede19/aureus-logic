'use client';
import { useState, useEffect } from 'react';

const initialMessages = [
  '> Connecting to liquidity providers... [OK]',
  '> Syncing XAUUSD order book... [OK]',
  '> Calibrating volatility index... [OK]',
];

const scanningMessages = [
  '> Analyzing GBP/USD H4 structure...',
  '> Checking XAUUSD key level 2650...',
  '> Volume spike detected in EUR/JPY...',
  '> Validating trend correlation...',
  '> Latency check: 14ms [OPTIMAL]',
  '> Institutional block detected: US30...',
];

export default function TerminalSimulator() {
  const [messages, setMessages] = useState<string[]>(initialMessages);
  const [showAlert, setShowAlert] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Initial delay before starting scanning
    const initialDelay = setTimeout(() => {
      setMessages((prev) => [...prev, '> SCANNING MARKETS...']);
    }, 1000);

    return () => clearTimeout(initialDelay);
  }, []);

  useEffect(() => {
    if (currentIndex < scanningMessages.length) {
      const timer = setTimeout(() => {
        setMessages((prev) => {
          const newMessages = [...prev, scanningMessages[currentIndex]];
          // Keep only last 8 messages
          return newMessages.slice(-8);
        });
        setCurrentIndex((prev) => prev + 1);
      }, 1500);

      return () => clearTimeout(timer);
    } else if (currentIndex === scanningMessages.length && !showAlert) {
      // Show alert after all messages
      const alertTimer = setTimeout(() => {
        setShowAlert(true);
      }, 500);

      return () => clearTimeout(alertTimer);
    }
  }, [currentIndex, showAlert]);

  return (
    <div className="glass-panel-dark p-1 rounded-lg border-glow">
      <div className="bg-black rounded p-4 font-mono text-xs h-[400px] overflow-hidden relative">
        {/* Terminal Header */}
        <div className="flex justify-between border-b border-gray-800 pb-2 mb-4 text-gray-500">
          <span>TERMINAL_V2.4</span>
          <span>AUREUS_CORE: ACTIVE</span>
        </div>

        {/* Live Feed */}
        <div className="space-y-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`font-mono text-xs ${
                msg.includes('SCANNING')
                  ? 'text-emerald-500'
                  : msg.includes('[OK]')
                  ? 'text-gray-400'
                  : 'text-green-400'
              }`}
            >
              {msg}
            </div>
          ))}
        </div>

        {/* Signal Alert Box */}
        {showAlert && (
          <div className="absolute bottom-4 left-4 right-4 bg-emerald-900/20 border border-emerald-500/50 p-4 rounded fade-in">
            <div className="flex justify-between items-center mb-2">
              <span className="text-yellow-400 font-bold">SIGNAL DETECTED</span>
              <span className="text-xs text-emerald-400">CONFIDENCE: 97%</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-white text-xs">
              <div>
                PAIR: <span className="text-white font-bold">Gold</span>
              </div>
              <div>
                ACTION: <span className="text-green-400 font-bold">BUY</span>
              </div>
              <div className="col-span-2">
                REASON: <span className="text-gray-400">Heatmap Divergence</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}