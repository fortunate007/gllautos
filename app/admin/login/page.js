import Link from 'next/link';
import { login } from '../actions';

export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <div className="adbox">
      <h1>Admin login</h1>
      <form action={login} className="form">
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        {sp.error && <p className="notice err">{sp.error === '1' ? 'Wrong email or password.' : sp.error}</p>}
        {sp.denied && <p className="notice err">This account is not an admin. Customers can log in from the main site.</p>}
        <button className="btn block">Log in</button>
      </form>
      <p className="muted" style={{ marginTop: 14, fontSize: 14 }}>Customer? <Link href="/login" style={{ textDecoration: 'underline' }}>Login here</Link></p>
    </div>
  );
}
