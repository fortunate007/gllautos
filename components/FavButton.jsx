'use client';
import { useState, useTransition } from 'react';
import { toggleFavorite } from '@/app/auth-actions';

export default function FavButton({ id, initial = false }) {
  const [fav, setFav] = useState(initial);
  const [pending, start] = useTransition();
  const click = (e) => {
    e.preventDefault(); e.stopPropagation();
    start(async () => {
      const r = await toggleFavorite(id);
      if (r?.needLogin) { window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname + window.location.search); return; }
      if (typeof r?.fav === 'boolean') setFav(r.fav);
    });
  };
  return (
    <button type="button" className={`heart${fav ? ' on' : ''}`} onClick={click} disabled={pending} aria-pressed={fav} aria-label={fav ? 'Remove from saved cars' : 'Save this car'}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
    </button>
  );
}
