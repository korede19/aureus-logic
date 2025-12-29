# Aureus Logic - Advanced Agentic AI Trading Platform

A professional Next.js 14 application showcasing an advanced agentic AI trading intelligence platform with real-time heatmaps, terminal simulation, and institutional-grade design.

## 🎯 Features

- **Advanced Agentic AI** - Intelligent trading validation system
- **Real-time Terminal Simulator** - Live feed animation with signal detection
- **Interactive Heatmaps** - Currency strength visualization with Chart.js
- **Institutional Design** - Dark velvet theme with gold accents
- **Stripe Integration** - Secure payment processing for subscriptions
- **SEO Optimized** - Complete metadata and structured data
- **TypeScript** - Full type safety throughout the application
- **Responsive Design** - Mobile-first approach

## 📁 Project Structure

```
aureus-logic/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx  # Main navigation
│   │   │   └── Footer.tsx      # Site footer
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── IntelligenceSection.tsx
│   │   │   ├── HeatmapsSection.tsx
│   │   │   ├── AccessSection.tsx
│   │   │   └── FAQSection.tsx
│   │   ├── charts/
│   │   │   └── HeatmapChart.tsx
│   │   ├── ui/
│   │   │   ├── TerminalSimulator.tsx
│   │   │   ├── PricingCard.tsx
│   │   │   └── TechGrid.tsx
│   │   └── effects/
│   │       └── GlowEffect.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   └── constants.ts
│   └── types/
│       └── index.ts
└── public/
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Create Next.js App**

```bash
npx create-next-app@latest aureus-logic --typescript --tailwind --app --src-dir
cd aureus-logic
```

2. **Install Dependencies**

```bash
npm install chart.js react-chartjs-2
```

3. **Copy Files**

Copy all component files into the structure shown above.

4. **Run Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Color Palette

- **Velvet Dark**: `#022c22` - Primary background
- **Velvet Mid**: `#064e3b` - Section backgrounds
- **Gold**: `#fbbf24` - Accent color
- **Emerald**: Various shades for UI elements

### Typography

- **Playfair Display** - Serif headings
- **Inter** - Body text
- **JetBrains Mono** - Terminal and code

### Components

#### Terminal Simulator

Real-time animated terminal feed that simulates market scanning and signal detection:

- Progressive message display
- Animated signal alerts
- Terminal-style UI

#### Heatmap Chart

Interactive currency strength visualization:

- Real-time data display
- Gradient bar charts
- Color-coded strength indicators

#### Pricing Cards

Flexible pricing component with:

- Stripe integration
- Feature lists
- Premium/standard variants
- Responsive layout

## 🔧 Configuration

### Stripe Payment Links

Update payment links in `src/lib/constants.ts`:

```typescript
export const STRIPE_LINKS = {
  MENTORSHIP: 'your-stripe-link-here',
  STANDALONE: 'your-stripe-link-here',
};
```

### External Links

Configure academy link in constants:

```typescript
export const EXTERNAL_LINKS = {
  ACADEMY: 'https://www.capitalmarketsacademy.com',
};
```

## 📊 Chart Configuration

Heatmap chart uses Chart.js with:

- Bar chart type
- Gradient backgrounds
- Custom tooltips
- Responsive design

## 🎭 Animation System

Custom animations include:

- **Fade In**: Smooth entry animations
- **Glow Effects**: Pulsing status indicators
- **Terminal Typing**: Progressive message display
- **Hover Effects**: Interactive card scaling

## 🔒 Security

- No API keys in frontend code
- Stripe Checkout for secure payments
- HTTPS required for production
- Environment variables for sensitive data

## 📈 Performance

- Server components by default
- Client components only for interactivity
- Optimized fonts with `next/font`
- Code splitting per route
- Lazy loading for charts

## 🌐 SEO Features

- Complete meta tags
- Open Graph integration
- Twitter Cards
- Structured data (JSON-LD)
- Semantic HTML
- Canonical URLs

## 🚢 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
vercel
```

## 📝 Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://trading.capitalmarketsacademy.com
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_key_here
```

## 🧪 Testing

```bash
npm run lint
```

## 📄 License

Copyright © 2025 Capital Markets Academy. All Rights Reserved.

## 🤝 Support

For questions or support:
- Visit: [Capital Markets Academy](https://www.capitalmarketsacademy.com)
- Email: support@capitalmarketsacademy.com

---

Built with Next.js 14, TypeScript, Tailwind CSS, and Chart.js