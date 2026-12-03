import { cache } from 'react';
import { createClient } from '@/lib/supabase-server';
import { isConfigured } from '@/lib/db';

// Who is logged in, and are they an admin? (one lookup per request)
export const getUserInfo = cache(async () => {
  if (!isConfigured()) return { user: null, isAdmin: false };
  try {
    const sb = await createClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return { user: null, isAdmin: false };
    const { data } = await sb.from('admins').select('user_id').eq('user_id', user.id).maybeSingle();
    return { user, isAdmin: !!data };
  } catch { return { user: null, isAdmin: false }; }
});

export async function getFavIds() {
  const { user } = await getUserInfo();
  if (!user) return [];
  try {
    const sb = await createClient();
    const { data } = await sb.from('favorites').select('car_id');
    return (data || []).map((r) => r.car_id);
  } catch { return []; }
}
