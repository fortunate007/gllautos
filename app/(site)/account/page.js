import Link from 'next/link';
import { redirect } from 'next/navigation';
import PageHero from '@/components/PageHero';
import CarCard from '@/components/CarCard';
import { getUserInfo } from '@/lib/auth';
import { getSettings } from '@/lib/db';
import { createClient } from '@/lib/supabase-server';
import { signOut } from '@/app/auth-actions';
export const metadata = { title: 'My account', robots: { index: false } };

export default async function Account() {
  const { user, isAdmin } = await getUserInfo();
  if (!user) redirect('/login?next=/account');
  const s = await getSettings();
  const sb = await createClient();
  const { data } = await sb.from('favorites').select('created_at, cars(*)').order('created_at', { ascending: false });
  const cars = (data || []).map((r) => r.cars).filter((c) => c && c.status !== 'hidden');
  return (
    <>
      <PageHero title="My account" text={user.user_metadata?.name ? `Welcome, ${user.user_metadata.name}` : user.email} />
      <div className="wrap page">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 22 }}>
          {isAdmin && <Link className="btn sm" href="/admin">Admin dashboard</Link>}
          <Link className="btn ol sm" href="/#inventory">Browse cars</Link>
          <form action={signOut}><button className="btn ol sm">Log out</button></form>
        </div>
        <h2 style={{ fontSize: 24, marginBottom: 14 }}>Saved cars</h2>
        {cars.length === 0 && <p className="muted">You have not saved any cars yet. Tap the heart on a car to keep it here.</p>}
        <div className="grid">{cars.map((c) => <CarCard key={c.id} car={c} wa={s.whatsapp} fav />)}</div>
      </div>
    </>
  );
}
