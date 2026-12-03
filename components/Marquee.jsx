import Link from 'next/link';

// Endless strip of makes, each one a shortcut to the search
export default function Marquee({ makes }) {
  if (!makes?.length) return null;
  const copies = Math.ceil(16 / makes.length) * 2;
  const items = Array.from({ length: copies }, () => makes).flat();
  return (
    <div className="marq" aria-label="Shop by make">
      <div className="marq-track">
        {items.map((m, i) => <Link key={`${m}-${i}`} href={`/?make=${encodeURIComponent(m)}#find`} tabIndex={i < makes.length ? 0 : -1}>{m}</Link>)}
      </div>
    </div>
  );
}
