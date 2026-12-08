export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gllautos.co.ke';

export const DEFAULTS = {
  name: 'GLL Motors', tagline: 'Quality cars. Great value.',
  whatsapp: '254718361751', phone: '+254 718 361 751', email: 'info@gllautos.co.ke',
  address: '', hours: '', banner_seconds: 1.5, logo_url: '/logo.png',
  facebook: '', instagram: '', tiktok: '', x: '', linkedin: '',
};

export const TYPES = { direct_import: 'DIRECT IMPORT', in_stock: 'IN STOCK', foreign_used: 'FOREIGN USED', new: 'NEW', used: 'USED', trucks: 'TRUCKS', hybrid: 'HYBRID' };
export const FUELS = ['Petrol', 'Diesel', 'Hybrid', 'Plug-in Hybrid', 'Electric'];
export const TRANSMISSIONS = ['Automatic', 'Manual', 'CVT'];

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Import With Us', href: '/import' },
  { label: 'Featured Cars', href: '/#inventory' },
  { label: 'Local Stock', href: '/?type=in_stock#find' },
  { label: 'Import With Us', href: '/import' },
  { label: 'Sell Your Car', href: '/sell' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const fmtKES = (n) => (n ? 'KES ' + Number(n).toLocaleString('en-KE') : 'Ask for price');
export const waLink = (num, text) => `https://wa.me/${String(num || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
export const carMsg = (c) => `Hello GLL Motors, I’m interested in the ${c.title}. ${SITE_URL}/cars/${c.slug} Please share more details.`;

export function specRows(c) {
  const km = (v, u) => (v ? `${Number(v).toLocaleString('en-KE')} ${u}` : '');
  return [
    ['Year', c.year], ['Mileage', km(c.mileage, 'km')], ['Fuel', c.fuel], ['Transmission', c.transmission],
    ['Engine', km(c.engine_cc, 'cc')], ['Seats', c.seats], ['Colour', c.color], ['Location', c.location],
    ['Make', c.make], ['Model', c.model], ['Type', TYPES[c.type]],
  ].filter(([, v]) => v !== '' && v != null);
}
