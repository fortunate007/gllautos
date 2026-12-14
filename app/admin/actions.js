'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase-server';
import { getUserInfo } from '@/lib/auth';

const txt = (fd, k) => String(fd.get(k) || '').trim() || null;
const int = (fd, k) => { const x = parseInt(String(fd.get(k) || '').replace(/[^0-9]/g, ''), 10); return Number.isFinite(x) ? x : null; };
const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);

async function guard() {
  const { user, isAdmin } = await getUserInfo();
  if (!user || !isAdmin) redirect('/admin/login');
  return await createClient();
}
const refresh = () => { revalidatePath('/', 'layout'); };

export async function login(fd) {
  const sb = await createClient();
  const { error } = await sb.auth.signInWithPassword({ email: String(fd.get('email') || ''), password: String(fd.get('password') || '') });
  if (error) redirect('/admin/login?error=' + encodeURIComponent(error.message.slice(0, 120)));
  redirect('/admin');
}

export async function logout() {
  const sb = await createClient();
  await sb.auth.signOut();
  redirect('/admin/login');
}

export async function carAction(fd) {
  const sb = await guard();
  const id = String(fd.get('id') || ''); const d = String(fd.get('do') || '');
  const set = { sold: { status: 'sold' }, avail: { status: 'available' }, hide: { status: 'hidden' }, show: { status: 'available' }, feature: { featured: true }, unfeature: { featured: false } }[d];
  if (set) await sb.from('cars').update(set).eq('id', id);
  if (d === 'delete') await sb.from('cars').delete().eq('id', id);
  refresh();
}

export async function saveCar(fd) {
  const sb = await guard();
  let images = [];
  try { images = JSON.parse(String(fd.get('images') || '[]')).filter((u) => typeof u === 'string'); } catch {}
  const title = txt(fd, 'title');
  if (!title) redirect('/admin');
  const row = {
    title, make: txt(fd, 'make'), model: txt(fd, 'model'), year: int(fd, 'year'), price: int(fd, 'price'), deposit: int(fd, 'deposit'), monthly_installment: int(fd, 'monthly_installment'), installment_months: int(fd, 'installment_months'), cif: int(fd, 'cif'), mileage: int(fd, 'mileage'),
    engine_cc: int(fd, 'engine_cc'), seats: int(fd, 'seats'), color: txt(fd, 'color'), fuel: txt(fd, 'fuel'), transmission: txt(fd, 'transmission'),
    location: txt(fd, 'location'), type: txt(fd, 'type') || 'in_stock', status: txt(fd, 'status') || 'available',
    featured: fd.get('featured') === '1', description: txt(fd, 'description'), images,
  };
  const id = txt(fd, 'id');
  if (id) await sb.from('cars').update(row).eq('id', id);
  else await sb.from('cars').insert({ ...row, slug: `${slugify(title)}-${Math.random().toString(36).slice(2, 6)}` });
  refresh();
  redirect('/admin');
}

export async function updateLead(fd) {
  const sb = await guard();
  await sb.from('leads').update({ status: String(fd.get('status') || 'new') }).eq('id', String(fd.get('id') || ''));
  revalidatePath('/admin/leads');
}
export async function deleteLead(fd) {
  const sb = await guard();
  await sb.from('leads').delete().eq('id', String(fd.get('id') || ''));
  revalidatePath('/admin/leads');
}

export async function saveSettings(fd) {
  const sb = await guard();
  const data = {};
  for (const k of ['name', 'tagline', 'phone', 'email', 'address', 'hours', 'logo_url', 'facebook', 'instagram', 'tiktok', 'x', 'linkedin']) { const v = txt(fd, k); if (v) data[k] = v; }
  const wa = String(fd.get('whatsapp') || '').replace(/\D/g, ''); if (wa) data.whatsapp = wa;
  const sec = parseFloat(String(fd.get('banner_seconds') || '')); if (Number.isFinite(sec)) data.banner_seconds = Math.min(15, Math.max(0.8, sec));
  await sb.from('site_settings').upsert({ id: 1, data });
  refresh();
  redirect('/admin/settings?saved=1');
}
