import Link from 'next/link';
import { redirect } from 'next/navigation';
import { signIn, signUp } from '@/app/auth-actions';
import { getUserInfo } from '@/lib/auth';
export const metadata = { title: 'Login', robots: { index: false } };

export default async function LoginPage({ searchParams }) {
  const sp = await searchParams;
  const { user } = await getUserInfo();
  const next = typeof sp.next === 'string' && sp.next.startsWith('/') ? sp.next : '';
  if (user) redirect(next || '/account');
  const signup = sp.tab === 'signup';
  const q = (t) => `/login?${new URLSearchParams({ ...(t ? { tab: t } : {}), ...(next ? { next } : {}) }).toString()}`;
  return (
    <div className="wrap page">
      <div className="authbox">
        <div className="authtabs"><Link href={q('')} className={signup ? '' : 'on'}>Login</Link><Link href={q('signup')} className={signup ? 'on' : ''}>Create account</Link></div>
        {sp.error && <p className="notice err" style={{ marginBottom: 12 }}>{sp.error === '1' ? 'Wrong email or password.' : sp.error}</p>}
        {sp.checkemail && <p className="notice ok" style={{ marginBottom: 12 }}>Almost done. Check your email and click the confirmation link, then log in.</p>}
        {signup ? (
          <form action={signUp} className="form">
            <input type="hidden" name="next" value={next} />
            <label>Your name<input name="name" autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Password (8+ characters)<input name="password" type="password" required minLength={8} autoComplete="new-password" /></label>
            <button className="btn block">Create account</button>
          </form>
        ) : (
          <form action={signIn} className="form">
            <input type="hidden" name="next" value={next} />
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
            <button className="btn block">Login</button>
          </form>
        )}
        <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>Save cars you love and come back to them any time. Staff? <Link href="/admin/login" style={{ textDecoration: 'underline' }}>Admin login</Link></p>
      </div>
    </div>
  );
}
