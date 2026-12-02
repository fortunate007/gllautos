import { db } from '@/lib/db';
import { SITE_URL } from '@/lib/config';
export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const pages = ['', '/import', '/sell', '/services', '/about', '/contact', '/blog'].map((p) => ({ url: SITE_URL + p, changeFrequency: 'weekly' }));
  try {
    const { data } = await db().from('cars').select('slug,created_at').in('status', ['available', 'sold']);
    (data || []).forEach((c) => pages.push({ url: `${SITE_URL}/cars/${c.slug}`, lastModified: c.created_at }));
  } catch {}
  return pages;
}
