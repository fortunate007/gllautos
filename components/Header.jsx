'use client';
import Link from 'next/link';
import { useState } from 'react';
import { NAV } from '@/lib/config';
import { signOut } from '@/app/auth-actions';

export default function Header({ s, user, isAdmin }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <div className="topbar"><div className="wrap">
        <span className="tb-left">
          <a href={`mailto:${s.email}`}>{s.email}</a>
          <a href={`tel:${String(s.phone).replace(/\s/g, '')}`}>{s.phone}</a>
        </span>
        <span className="tb-auth">
          {user ? (
            <>
              <Link href="/account">My account</Link>
              {isAdmin && <Link href="/admin">Admin</Link>}
              <form action={signOut}><button className="linkbtn">Log out</button></form>
            </>
          ) : (
            <><Link href="/login">Login</Link><Link href="/admin/login">Admin Login</Link></>
          )}
        </span>
      </div></div>
      <header className={`head${open ? ' open' : ''}`}>
        <div className="wrap head-in">
          <Link href="/" className="logo" onClick={close}><img src={s.logo_url} alt={s.name} /></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><span /><span /><span /></button>
          <nav className="nav" id="nav" aria-label="Main">
            {NAV.map((n) => <Link key={n.label} href={n.href} onClick={close}>{n.label}</Link>)}
            <div className="menu-auth">
              {user ? (
                <>
                  <Link href="/account" className="btn" onClick={close}>My account</Link>
                  {isAdmin && <Link href="/admin" className="btn ol" onClick={close}>Admin dashboard</Link>}
                  <form action={signOut}><button className="btn ol block">Log out</button></form>
                </>
              ) : (
                <>
                  <Link href="/login" className="btn" onClick={close}>Login</Link>
                  <Link href="/admin/login" className="btn ol" onClick={close}>Admin Login</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
