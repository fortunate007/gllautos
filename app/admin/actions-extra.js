'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase-server';
import { getUserInfo } from '@/lib/auth';

const txt = (fd, k) => String(fd.get(k) || '').trim() || null;
const int = (fd, k, d = null) => { const x = parseInt(String(fd.get(k) || '').replace(/[^0-9-]/g, ''), 10); return Number.isFinite(x) ? x : d; };
const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
const fail = (path, e) => redirect(`${path}?err=${encodeURIComponent(String(e.message || e).slice(0, 160))}`);

async function guard() {
  const { user, isAdmin } = await getUserInfo();
  if (!user || !isAdmin) redirect('/admin/login');
  return await createClient();
}
const refresh = () => { revalidatePath('/', 'layout'); };

/* ---------- blog posts ---------- */
export async function savePost(fd) {
  const sb = await guard();
  const title = txt(fd, 'title');
  if (!title) redirect('/admin/posts');
  const row = { title, excerpt: txt(fd, 'excerpt'), body: txt(fd, 'body'), cover: txt(fd, 'cover'), published: fd.get('published') === '1' };
  const id = txt(fd, 'id');
  const { error } = id
    ? await sb.from('posts').update(row).eq('id', id)
    : await sb.from('posts').insert({ ...row, slug: `${slugify(title)}-${Math.random().toString(36).slice(2, 6)}` });
  if (error) fail('/admin/posts', error);
  refresh();
  redirect('/admin/posts');
}

export async function postAction(fd) {
  const sb = await guard();
  const id = String(fd.get('id') || ''); const d = String(fd.get('do') || '');
  let error = null;
  if (d === 'publish') ({ error } = await sb.from('posts').update({ published: true }).eq('id', id));
  if (d === 'unpublish') ({ error } = await sb.from('posts').update({ published: false }).eq('id', id));
  if (d === 'delete') ({ error } = await sb.from('posts').delete().eq('id', id));
  if (error) fail('/admin/posts', error);
  refresh();
  redirect('/admin/posts');
}

/* ---------- offers ---------- */
export async function saveOffer(fd) {
  const sb = await guard();
  const title = txt(fd, 'title');
  if (!title) redirect('/admin/offers');
  const row = {
    title, description: txt(fd, 'description'), badge: txt(fd, 'badge'), image: txt(fd, 'image'), link: txt(fd, 'link'),
    active: fd.get('active') !== '0', starts_on: txt(fd, 'starts_on'), ends_on: txt(fd, 'ends_on'), sort: int(fd, 'sort', 0),
  };
  const id = txt(fd, 'id');
  const { error } = id ? await sb.from('offers').update(row).eq('id', id) : await sb.from('offers').insert(row);
  if (error) fail('/admin/offers', error);
  refresh();
  redirect('/admin/offers');
}

export async function offerAction(fd) {
  const sb = await guard();
  const id = String(fd.get('id') || ''); const d = String(fd.get('do') || '');
  let error = null;
  if (d === 'on') ({ error } = await sb.from('offers').update({ active: true }).eq('id', id));
  if (d === 'off') ({ error } = await sb.from('offers').update({ active: false }).eq('id', id));
  if (d === 'delete') ({ error } = await sb.from('offers').delete().eq('id', id));
  if (error) fail('/admin/offers', error);
  refresh();
  redirect('/admin/offers');
}

/* ---------- admins ---------- */
export async function addAdmin(fd) {
  const sb = await guard();
  const { error } = await sb.rpc('add_admin', { p_email: String(fd.get('email') || '') });
  if (error) fail('/admin/admins', error);
  redirect('/admin/admins?ok=1');
}

export async function removeAdmin(fd) {
  const sb = await guard();
  const { error } = await sb.rpc('remove_admin', { p_user: String(fd.get('user') || '') });
  if (error) fail('/admin/admins', error);
  redirect('/admin/admins?ok=1');
}
