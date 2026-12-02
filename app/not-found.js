import Link from 'next/link';
export default function NotFound() {
  return (
    <div style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
      <div>
        <h1 style={{ fontSize: 56 }}>404</h1>
        <p className="muted" style={{ margin: '8px 0 18px' }}>We couldn’t find that page.</p>
        <Link className="btn" href="/">Back to GLL Motors</Link>
      </div>
    </div>
  );
}
