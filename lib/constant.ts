export const STRIPE_LINKS = {
  MENTORSHIP: 'https://buy.stripe.com/7sYeVc1VoeDE43qcxn',
  STANDALONE: 'https://buy.stripe.com/8x2dR8gQianodE02WN',
} as const;

// Terminal Messages
export const TERMINAL_INITIAL_MESSAGES = [
  '> Connecting to liquidity providers... [OK]',
  '> Syncing XAUUSD order book... [OK]',
  '> Calibrating volatility index... [OK]',
] as const;

export const TERMINAL_SCANNING_MESSAGES = [
  '> Analyzing GBP/USD H4 structure...',
  '> Checking XAUUSD key level 2650...',
  '> Volume spike detected in EUR/JPY...',
  '> Validating trend correlation...',
  '> Latency check: 14ms [OPTIMAL]',
  '> Institutional block detected: US30...',
] as const;

// External Links
export const EXTERNAL_LINKS = {
  ACADEMY: 'https://www.capitalmarketsacademy.com',
} as const;