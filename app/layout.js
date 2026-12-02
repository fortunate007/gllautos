import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import { SITE_URL } from '@/lib/config';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const play = Playfair_Display({ subsets: ['latin'], variable: '--font-play', display: 'swap', weight: ['600', '700'] });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'GLL Motors | Cars for sale and imports in Kenya', template: '%s | GLL Motors' },
  description: 'Quality cars, great value. Browse cars in stock in Kenya or let GLL Motors import your next car from Japan, the UK and beyond.',
  openGraph: { siteName: 'GLL Motors', type: 'website', locale: 'en_KE' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${play.variable}`}>
      <body>{children}</body>
    </html>
  );
}
