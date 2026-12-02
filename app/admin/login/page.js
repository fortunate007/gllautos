import { login } from '../actions';

export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <div className="adbox">
      <h1>Admin login</h1>
      <form action={login} className="form">
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        {sp.error && <p className="notice err">Wrong email or password.</p>}
        <button className="btn block">Log in</button>
      </form>
    </div>
  );
}
