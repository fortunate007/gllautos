import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(request) {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL || '', k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const ok = /^https?:\/\//.test(u) && !/YOUR-/i.test(u + k) && k.length > 20;
  const path = request.nextUrl.pathname;
  const adminArea = path.startsWith('/admin') && path !== '/admin/login';
  const toLogin = (denied) => { const url = request.nextUrl.clone(); url.pathname = '/admin/login'; url.search = denied ? '?denied=1' : ''; return NextResponse.redirect(url); };

  if (!ok) return adminArea ? NextResponse.redirect(new URL('/', request.url)) : NextResponse.next();
  const hasAuth = request.cookies.getAll().some((c) => c.name.startsWith('sb-'));
  if (!hasAuth) return adminArea ? toLogin() : NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(u, k, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (adminArea) {
    if (!user) return toLogin();
    const { data } = await supabase.from('admins').select('user_id').eq('user_id', user.id).maybeSingle();
    if (!data) return toLogin(true);
  }
  return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)'] };
