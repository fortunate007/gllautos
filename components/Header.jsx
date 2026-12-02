'use client';
import Link from 'next/link';
import { useState } from 'react';
import { NAV } from '@/lib/config';

export default function Header({ s }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <div className="topbar"><div className="wrap">
        <a href={`mailto:${s.email}`}>{s.email}</a>
        <a href={`tel:${String(s.phone).replace(/\s/g, '')}`}>{s.phone}</a>
      </div></div>
      <header className={`head${open ? ' open' : ''}`}>
        <div className="wrap head-in">
          <Link href="/" className="logo" onClick={close}><img src={s.logo_url} alt={s.name} /></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><span /><span /><span /></button>
          <nav className="nav" id="nav" aria-label="Main">
            {NAV.map((n) => <Link key={n.label} href={n.href} onClick={close}>{n.label}</Link>)}
          </nav>
        </div>
      </header>
    </>
  );
}
