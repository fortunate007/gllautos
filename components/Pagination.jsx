import Link from 'next/link';

export default function Pagination({ page, pages, sp }) {
  if (pages < 2) return null;
  const href = (n) => {
    const p = new URLSearchParams();
    Object.entries(sp).forEach(([k, v]) => { if (v && k !== 'page') p.set(k, v); });
    if (n > 1) p.set('page', n);
    const q = p.toString();
    return (q ? `/?${q}` : '/') + '#inventory';
  };
  const nums = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) out.push(<span key={`d${n}`} className="dots">…</span>);
    out.push(<Link key={n} href={href(n)} className={n === page ? 'on' : ''}>{n}</Link>);
  });
  return (
    <nav className="pager" aria-label="Pages">
      {page > 1 && <Link href={href(page - 1)}>Prev</Link>}
      {out}
      {page < pages && <Link href={href(page + 1)}>Next</Link>}
    </nav>
  );
}
