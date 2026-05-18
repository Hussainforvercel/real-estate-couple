import type { Metadata } from 'next';
import { Playfair_Display, Manrope } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Real Estate Couple Dubai | Oday & Yasmeen',
  description: 'Ultra-luxury Dubai real estate advisors. Discover curated villas, penthouses, and off-plan investments with cinematic digital experiences.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="bg-luxury-bg text-luxury-black font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
