'use server';
const safe = async (fn) => { try { return await fn(); } catch (e) { return { error: e }; } };
import { db } from '@/lib/db';

export async function submitLead(prev, fd) {
  if (fd.get('website')) return { ok: true }; // honeypot
  const t = (k, n) => String(fd.get(k) || '').trim().slice(0, n);
  const name = t('name', 120), phone = t('phone', 40);
  if (!name || phone.replace(/\D/g, '').length < 9) return { ok: false, error: 'Please enter your name and a valid phone number.' };
  const extra = {};
  for (const [k, v] of fd.entries()) {
    if (k.startsWith('$') || ['name', 'phone', 'email', 'message', 'kind', 'car_id', 'website'].includes(k)) continue;
    extra[k] = String(v).slice(0, 500);
  }
  const carId = t('car_id', 60) || null;
  const { error } = await safe(() => db().from('leads').insert({ kind: t('kind', 20) || 'inquiry', name, phone, email: t('email', 160) || null, message: t('message', 2000) || null, car_id: carId, extra }));
  if (error) return { ok: false, error: 'Sorry, something went wrong. Please WhatsApp us instead.' };
  return { ok: true };
}
