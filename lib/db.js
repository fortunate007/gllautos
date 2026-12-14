console.log('SUPABASE CHECK', !!(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL), ((process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY) || '').length);
import { createClient } from '@supabase/supabase-js';
import { DEFAULTS } from './config';

export const isConfigured = () => {
  const u = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL) || '', k = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY) || '';
  return /^https?:\/\//.test(u) && !/YOUR-/i.test(u + k) && k.length > 20;
};
export const db = () => {
  if (!isConfigured()) throw new Error('Supabase is not connected yet (edit .env.local)');
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL), (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY), {
    auth: { persistSession: false },
    global: { fetch: (u, o) => fetch(u, { ...o, signal: AbortSignal.timeout(6000) }) },
  });
};

const clean = (s) => String(s).replace(/[%,()*]/g, ' ').trim();
const n = (v) => { const x = parseInt(v, 10); return Number.isFinite(x) ? x : null; };

export async function getSettings() {
  try {
    const { data } = await db().from('site_settings').select('data').eq('id', 1).maybeSingle();
    return { ...DEFAULTS, ...(data?.data || {}) };
  } catch { return DEFAULTS; }
}

export async function getFacets() {
  const out = { makes: [], models: {}, types: {} };
  try {
    const { data } = await db().from('cars').select('make,model,type').in('status', ['available', 'sold']);
    const makes = {};
    for (const c of data || []) {
      if (c.make) { makes[c.make] = 1; const list = (out.models[c.make] ||= []); if (c.model && !list.includes(c.model)) list.push(c.model); }
      if (c.type) out.types[c.type] = (out.types[c.type] || 0) + 1;
    }
    out.makes = Object.keys(makes).sort();
    Object.values(out.models).forEach((l) => l.sort());
  } catch {}
  return out;
}

export async function getFeatured() {
  try {
    const { data } = await db().from('cars').select('*').eq('status', 'available')
      .order('featured', { ascending: false }).order('created_at', { ascending: false }).limit(80);
    const withImg = (data || []).filter((c) => c.images?.length);
    const rank = (c) => (c.featured ? 0 : c.type === 'direct_import' ? 1 : c.type === 'in_stock' ? 2 : 3);
    const feat = withImg.filter((c) => rank(c) < 3).sort((a, b) => rank(a) - rank(b));
    return (feat.length ? feat : withImg).slice(0, 10);
  } catch { return []; }
}

export async function searchCars(sp, page = 1, per = 12) {
  try {
    let q = db().from('cars').select('*', { count: 'exact' }).in('status', ['available', 'sold']);
    if (sp.type) q = q.in('type', sp.type.split(','));
    if (sp.make) q = q.eq('make', sp.make);
    if (sp.model) q = q.eq('model', sp.model);
    if (sp.q) { const t = clean(sp.q); q = q.or(`title.ilike.%${t}%,make.ilike.%${t}%,model.ilike.%${t}%`); }
    if (sp.fuel) q = q.eq('fuel', sp.fuel);
    const rng = [['ymin', 'year', 'gte'], ['ymax', 'year', 'lte'], ['min', 'price', 'gte'], ['max', 'price', 'lte'], ['mmin', 'mileage', 'gte'], ['mmax', 'mileage', 'lte'], ['cmin', 'engine_cc', 'gte'], ['cmax', 'engine_cc', 'lte']];
    for (const [k, col, op] of rng) { const v = n(sp[k]); if (v !== null) q = q[op](col, v); }
    const from = (page - 1) * per;
    const { data, count } = await q.order('status', { ascending: true }).order('created_at', { ascending: false }).range(from, from + per - 1);
    return { cars: data || [], total: count || 0 };
  } catch { return { cars: [], total: 0 }; }
}

export async function getCar(slug) {
  try {
    const { data } = await db().from('cars').select('*').eq('slug', slug).in('status', ['available', 'sold']).maybeSingle();
    return data;
  } catch { return null; }
}

export async function getSimilar(car) {
  try {
    const { data } = await db().from('cars').select('*').eq('status', 'available').neq('id', car.id)
      .order('created_at', { ascending: false }).limit(30);
    const same = (data || []).filter((c) => c.make && c.make === car.make);
    return [...same, ...(data || []).filter((c) => !same.includes(c))].slice(0, 4);
  } catch { return []; }
}

export async function getPosts() {
  try { const { data } = await db().from('posts').select('*').eq('published', true).order('created_at', { ascending: false }); return data || []; } catch { return []; }
}
export async function getPost(slug) {
  try { const { data } = await db().from('posts').select('*').eq('slug', slug).eq('published', true).maybeSingle(); return data; } catch { return null; }
}

export async function getOffers() {
  try {
    const { data } = await db().from('offers').select('*').order('sort', { ascending: true }).order('created_at', { ascending: false }).limit(6);
    return data || [];
  } catch { return []; }
}
