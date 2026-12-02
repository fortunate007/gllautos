// Imports the cars from your live WordPress site by reading its public pages.
// Copies photos into your Supabase Storage so they survive the move. Safe to run again.
// Run:  npm run import        (dry run: DRY=1 npm run import)
import { createClient } from '@supabase/supabase-js';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const MAKES = ['Audi', 'Bentley', 'BMW', 'Caterpillar', 'Chevrolet', 'Ford', 'Honda', 'Howo Sinotruck', 'Howo Truck', 'Isuzu D-max', 'Land Rover', 'Lexus', 'Mazda', 'Mercedes Benz', 'Mitsubishi', 'Nissan', 'Peugeot', 'Subaru', 'Toyota', 'Tractor', 'Volkswagen', 'Volvo'];
const TYPE_MAP = { 'IN STOCK': 'in_stock', AVAILABLE: 'in_stock', 'DIRECT IMPORT': 'direct_import', 'FOREIGN USED': 'foreign_used', NEW: 'new', USED: 'used', TRUCKS: 'trucks', HYBRID: 'hybrid' };
const COLORS = ['wine red', 'white', 'black', 'silver', 'grey', 'gray', 'blue', 'red', 'green', 'yellow', 'orange', 'brown', 'beige', 'gold', 'burgundy', 'burgandy', 'maroon', 'pearl'];
const MODEL_FIX = { hillux: 'Hilux', hilux: 'Hilux', landcruiser: 'Land Cruiser' };
const SEED_SLUGS = ['2018-mazda-axela-hatchback', '2019-caterpillar-314fcr', '2020-mercedes-benz-gle-350d', '2019-toyota-land-cruiser-prado', '2017-subaru-forester', '2019-nissan-x-trail'];

export const text = (h = '') => h
  .replace(/<[^>]+>/g, ' ').replace(/&middot;|&#183;|&#xB7;/gi, '·').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’')
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();

const full = (u) => u.replace(/-\d+x\d+(?=\.(?:jpe?g|png|webp)(?:\?.*)?$)/i, '');
const titleCase = (w) => (/^[A-Z0-9-]{2,4}$/.test(w) ? w : /\d/.test(w) ? w.toUpperCase() : w.split('-').map((x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase()).join('-'));

export function parseSpecs(line = '') {
  const out = {};
  for (const t of line.split('·').map((x) => x.trim()).filter(Boolean)) {
    if (/^(19|20)\d{2}$/.test(t)) out.year = +t;
    else if (/hybrid/i.test(t) && t.length < 20) out.fuel = 'Hybrid';
    else if (/^petrol$/i.test(t)) out.fuel = 'Petrol';
    else if (/^diesel$/i.test(t)) out.fuel = 'Diesel';
    else if (/^electric$/i.test(t)) out.fuel = 'Electric';
    else if (/^auto/i.test(t)) out.transmission = 'Automatic';
    else if (/^manual/i.test(t)) out.transmission = 'Manual';
    else if (/^cvt/i.test(t)) out.transmission = 'CVT';
    else if (/km|\d{3}/i.test(t)) { const d = t.replace(/[^\d]/g, ''); if (d && +d >= 100) out.mileage = +d; }
  }
  return out;
}

export function splitTitle(title) {
  const low = title.toLowerCase();
  const make = MAKES.filter((m) => low.includes(m.toLowerCase())).sort((a, b) => b.length - a.length)[0] || null;
  let rest = title.replace(/\b(19|20)\d{2}\b/, ' ');
  if (make) rest = rest.replace(new RegExp(make.replace(/[-\s]/g, '[-\\s]'), 'i'), ' ');
  const comp = (rest.trim().match(/^(land cruiser|range rover|grand cherokee)/i) || [])[1];
  const first = comp || rest.trim().split(/\s+/)[0] || '';
  const model = comp ? comp.replace(/\b\w/g, (m) => m.toUpperCase()) : first ? (MODEL_FIX[first.toLowerCase()] || titleCase(first)) : null;
  return { make: make || (title.replace(/\b(19|20)\d{2}\b/, '').trim().split(/\s+/)[0] || null), model };
}

export function parseCards(html) {
  const out = [];
  for (const c of html.split('<article class="gll-card').slice(1)) {
    const slug = (c.match(/\/auto\/([^/"?#]+)/) || [])[1];
    if (!slug) continue;
    const badge = text((c.match(/class="gll-badge[^"]*">([^<]+)</) || [])[1] || '').toUpperCase();
    const price = Number(((c.match(/<strong>\s*KES\s*([\d,]+)\s*<\/strong>/i) || [])[1] || '').replace(/,/g, '')) || null;
    out.push({
      slug,
      title: text((c.match(/<h3><a[^>]*>([^<]*)<\/a>/) || [])[1] || ''),
      img: (c.match(/\ssrc="([^"]+)"/) || [])[1] || null,
      badge,
      specs: text((c.match(/class="gll-specs">([^<]*)</) || [])[1] || ''),
      desc: text((c.match(/class="gll-desc">([^<]*)</) || [])[1] || ''),
      price,
      sold: /^\s*sold/.test(c) || badge === 'SOLD',
    });
  }
  return out;
}

export function parseDetail(html) {
  const og = (p) => (html.match(new RegExp(`<meta[^>]+property=["']${p}["'][^>]+content=["']([^"']+)["']`, 'i')) || html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${p}["']`, 'i')) || [])[1];
  const main = og('og:image');
  const imgs = [...html.matchAll(/https?:\/\/[^"'\s)<>]+\/wp-content\/uploads\/[^"'\s)<>]+\.(?:jpe?g|png|webp)/gi)].map((m) => m[0])
    .filter((u) => !/logo|cropped|flag|icon|placeholder|favicon/i.test(u));
  const images = [...new Set([main, ...imgs].filter(Boolean).map(full))].slice(0, 8);
  const cut = html.search(/Post navigation|post-navigation/i);
  const area = cut > 0 ? html.slice(Math.max(0, cut - 9000), cut) : '';
  const paras = [...area.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => text(m[1]))
    .filter((p) => p.length >= 40 && !/email address will not|Save my name|Theme By|Skip to content|QUALITY CARS\. GREAT VALUE|Post navigation|Leave a Reply/i.test(p));
  const desc = paras.length ? paras.join('\n\n') : text(og('og:description') || '').replace(/\s*\[…\]\s*$/, '');
  return { images, desc };
}

function loadEnv() {
  if (!existsSync('.env.local')) return;
  for (const line of readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

async function get(u) {
  const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (GLL import)' } });
  if (!r.ok) throw new Error(`${r.status} ${u}`);
  return r;
}

async function main() {
  loadEnv();
  const DRY = !!process.env.DRY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!DRY && (!url || !key || url.includes('YOUR-PROJECT'))) {
    console.error('Put NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local first.\nThe service role key is in Supabase: Project Settings > API Keys > service_role (secret).');
    process.exit(1);
  }
  const sb = DRY ? null : createClient(url, key, { auth: { persistSession: false } });
  const SRC = (process.env.WP_URL || 'https://gllautos.co.ke').replace(/\/$/, '');

  const found = new Map();
  for (let p = 1; p <= 20; p++) {
    let html; try { html = await (await get(`${SRC}/?gp=${p}`)).text(); } catch (e) { console.error('Could not read', e.message); break; }
    const cards = parseCards(html); let added = 0;
    for (const c of cards) if (!found.has(c.slug)) { found.set(c.slug, c); added++; }
    console.log(`Listing page ${p}: ${cards.length} cars`);
    if (!cards.length || !added) break;
  }
  if (!found.size) { console.error('No cars found on the live site. Check that', SRC, 'opens in your browser.'); process.exit(1); }

  const mirror = async (src, slug, i) => {
    if (DRY) return src;
    for (const u of [...new Set([src, src.replace(/-\d+x\d+(?=\.\w+$)/, '')])]) {
      try {
        const r = await get(u); const buf = Buffer.from(await r.arrayBuffer());
        const ext = ((u.match(/\.(jpe?g|png|webp)(?:\?|$)/i) || [])[1] || 'jpg').toLowerCase();
        const path = `import/${slug}-${i}.${ext}`;
        const { error } = await sb.storage.from('cars').upload(path, buf, { contentType: r.headers.get('content-type') || 'image/jpeg', upsert: true, cacheControl: '31536000' });
        if (error) throw error;
        return sb.storage.from('cars').getPublicUrl(path).data.publicUrl;
      } catch {}
    }
    return src;
  };

  const needPrice = []; let ok = 0;
  for (const c of found.values()) {
    let d = { images: [], desc: '' };
    try { d = parseDetail(await (await get(`${SRC}/auto/${c.slug}/`)).text()); } catch {}
    const sp = parseSpecs(c.specs);
    const { make, model } = splitTitle(c.title);
    const yearTitle = (c.title.match(/\b(19|20)\d{2}\b/) || [])[0];
    const blob = `${c.title} ${d.desc || c.desc}`;
    const source = d.images.length ? d.images : (c.img ? [full(c.img)] : []);
    const images = []; let i = 1;
    for (const s of source.slice(0, 6)) images.push(await mirror(s, c.slug, i++));
    const row = {
      slug: c.slug, title: c.title, make, model,
      year: yearTitle ? +yearTitle : sp.year || null,
      price: c.price && c.price >= 10000 ? c.price : null,
      mileage: sp.mileage || null, fuel: sp.fuel || null, transmission: sp.transmission || null,
      engine_cc: +((blob.match(/(\d{3,4})\s?cc\b/i) || [])[1] || 0) || null,
      seats: +((blob.match(/(\d)\s*-?\s*seater/i) || [])[1] || 0) || null,
      color: (() => { const f = COLORS.find((x) => blob.toLowerCase().includes(x)); return f ? f.replace(/\b\w/g, (m) => m.toUpperCase()) : null; })(),
      type: TYPE_MAP[c.badge] || 'in_stock', description: d.desc || c.desc || null,
      status: c.sold ? 'sold' : 'available', images,
    };
    if (!row.price) needPrice.push(`${c.title}  (shown on the old site as KES ${c.price ?? '-'})`);
    if (DRY) { console.log(JSON.stringify({ ...row, description: (row.description || '').slice(0, 60) })); continue; }
    const { error } = await sb.from('cars').upsert(row, { onConflict: 'slug' });
    if (error) console.error('Failed:', c.title, '-', error.message); else { ok++; console.log('OK  ', c.title, `(${images.length} photos)`); }
  }

  if (!DRY && ok) {
    const stale = SEED_SLUGS.filter((s) => !found.has(s));
    if (stale.length) { await sb.from('cars').delete().in('slug', stale); console.log(`Removed ${stale.length} sample cars from the demo data.`); }
  }
  console.log(`\nImported ${ok} of ${found.size} cars.`);
  if (needPrice.length) console.log(`\nThese cars need a price in /admin (the old site had an invalid price):\n - ${needPrice.join('\n - ')}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e); process.exit(1); });
