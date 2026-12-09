import Link from 'next/link';
import Flag from './Flag';
import { COUNTRIES } from '@/lib/import-data';

export default function ImportCountries({ base = '/import' }) {
  return (
    <div className="imp-grid">
      {COUNTRIES.map((c) => (
        <Link key={c.code} href={`${base}?from=${encodeURIComponent(c.name)}#quote`} className={`jp-country${c.main ? ' main' : ''}`}>
          {c.main ? <Flag big /> : <span className="cc">{c.code}</span>}
          {c.main && <span className="tag">Main focus</span>}
          <h3>{c.name}</h3>
          <p>{c.text}</p>
          <span className="go">Import from {c.name} →</span>
        </Link>
      ))}
    </div>
  );
}
