import type { Metadata } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Aureus Logic | Advanced Agentic AI Trading Intelligence',
  description:
    'Aureus Logic is an Advanced Agentic AI. Trained on 10,000+ trades, technical analysis, and geo-political news. It prioritises Capital Preservation in milliseconds.',
  keywords:
    'Agentic AI Trading, Forex Heatmaps, Institutional Signals, Aureus Logic, Sam Onigbanjo, AI Trading Software, Gold Trading, Oil Trading',
  authors: [{ name: 'Capital Markets Academy' }],
  creator: 'Capital Markets Academy',
  openGraph: {
    type: 'website',
    url: 'https://trading.capitalmarketsacademy.com/',
    title: 'Aureus Logic | The Unfair Advantage',
    description:
      'Advanced Agentic AI prioritizing Capital Preservation. Light years ahead of standard trading bots.',
    siteName: 'Aureus Logic',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@SamOnigbanjo',
    title: 'Aureus Logic | AI Trading Intelligence',
    description:
      'Advanced Agentic AI prioritizing Capital Preservation. Light years ahead of standard trading bots.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="canonical"
          href="https://trading.capitalmarketsacademy.com/"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'SoftwareApplication',
                  name: 'Aureus Logic',
                  operatingSystem: 'Web-based',
                  applicationCategory: 'FinanceApplication',
                  offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'GBP',
                    description:
                      'Included with Capital Markets Academy Mentorship',
                  },
                  description:
                    'Advanced Agentic AI tool prioritizing Capital Preservation in milliseconds, utilizing technical analysis and geo-political news.',
                  author: {
                    '@type': 'Organization',
                    name: 'Capital Markets Academy',
                    url: 'https://www.capitalmarketsacademy.com/',
                  },
                },
                {
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    {
                      '@type': 'ListItem',
                      position: 1,
                      name: 'Home',
                      item: 'https://www.capitalmarketsacademy.com/',
                    },
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: 'Tools',
                      item: 'https://www.capitalmarketsacademy.com/tools/',
                    },
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: 'Aureus Logic',
                      item: 'https://trading.capitalmarketsacademy.com/',
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased selection:bg-yellow-400 selection:text-emerald-900">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}