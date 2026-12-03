'use server';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase-server';
import { getUserInfo } from '@/lib/auth';

const safeNext = (n) => (typeof n === 'string' && n.startsWith('/') && !n.startsWith('//') ? n : '/account');
const val = (fd, k) => String(fd.get(k) || '').trim();

export async function signIn(fd) {
  const sb = await createClient();
  const { error } = await sb.auth.signInWithPassword({ email: val(fd, 'email'), password: String(fd.get('password') || '') });
  if (error) redirect('/login?error=1');
  redirect(safeNext(fd.get('next')));
}

export async function signUp(fd) {
  const sb = await createClient();
  const { data, error } = await sb.auth.signUp({ email: val(fd, 'email'), password: String(fd.get('password') || ''), options: { data: { name: val(fd, 'name') } } });
  if (error) redirect('/login?tab=signup&error=' + encodeURIComponent(error.message.slice(0, 140)));
  if (!data.session) redirect('/login?checkemail=1');
  redirect(safeNext(fd.get('next')));
}

export async function signOut() {
  const sb = await createClient();
  await sb.auth.signOut();
  redirect('/');
}

export async function toggleFavorite(carId) {
  const { user } = await getUserInfo();
  if (!user) return { needLogin: true };
  const sb = await createClient();
  const { data } = await sb.from('favorites').select('car_id').eq('car_id', carId).eq('user_id', user.id).maybeSingle();
  if (data) { await sb.from('favorites').delete().eq('car_id', carId).eq('user_id', user.id); return { fav: false }; }
  const { error } = await sb.from('favorites').insert({ user_id: user.id, car_id: carId });
  return error ? { error: true } : { fav: true };
}
