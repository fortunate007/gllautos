import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import { SITE_URL } from '@/lib/config';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const play = Playfair_Display({ subsets: ['latin'], variable: '--font-play', display: 'swap', weight: ['600', '700'] });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'GLL Motors | Japan Car Imports to Kenya and Cars for Sale', template: '%s | GLL Motors' },
  description: 'Import your next car directly from Japan with GLL Motors. We source, inspect, ship, clear and register it for you. Start with a 20% deposit. Cars in stock in Kenya too.',
  openGraph: { siteName: 'GLL Motors', type: 'website', locale: 'en_KE' },
};

export const viewport = { themeColor: '#D61F26' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${play.variable}`}>
      <body>{children}</body>
    </html>
  );
}
