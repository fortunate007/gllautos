import Link from 'next/link';
import { NAV } from '@/lib/config';

export default function Footer({ s }) {
  const social = [['Facebook', s.facebook], ['Instagram', s.instagram], ['TikTok', s.tiktok], ['X', s.x], ['LinkedIn', s.linkedin]].filter(([, u]) => u);
  return (
    <footer className="foot"><div className="wrap">
      <div className="cols">
        <div>
          <h3>{s.name}</h3>
          <p>{s.tagline}</p>
          <p><a href={`mailto:${s.email}`}>{s.email}</a></p>
          <p><a href={`tel:${String(s.phone).replace(/\s/g, '')}`}>{s.phone}</a></p>
          {s.address && <p>{s.address}</p>}
          {s.hours && <p>{s.hours}</p>}
        </div>
        <div>
          <h3>Navigation</h3>
          <ul>{NAV.map((n) => <li key={n.label}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Start an import</h3>
          <p>Tell us the car and your budget. We source, ship, clear and register it for you.</p>
          <p><Link href="/import#quote" style={{ textDecoration: 'underline', fontWeight: 600 }}>Get a free quote →</Link></p>
          {social.length > 0 && <p style={{ marginTop: 10 }}>{social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener" style={{ marginRight: 12 }}>{n}</a>)}</p>}
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} {s.name}. All rights reserved.</div>
    </div></footer>
  );
}
