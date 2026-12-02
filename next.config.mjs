/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'gllautos.co.ke' },
    ],
  },
  // keep old WordPress addresses working (protects Google rankings)
  async redirects() {
    return [
      { source: '/buy-a-car', destination: '/', permanent: true },
      { source: '/featured-cars', destination: '/', permanent: true },
      { source: '/sell-a-vehicle', destination: '/sell', permanent: true },
      { source: '/kenya-car-import-process', destination: '/import', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/contacts', destination: '/contact', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/auto/:slug', destination: '/cars/:slug', permanent: true },
    ];
  },
};
export default nextConfig;
