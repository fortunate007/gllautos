'use client';
import { useEffect, useState } from 'react';
import CarCard from './CarCard';

export default function ResultsView({ cars, wa, favs = [] }) {
  const [v, setV] = useState('l');
  useEffect(() => { try { const x = localStorage.getItem('gllview'); if (x) setV(x); } catch {} }, []);
  const set = (x) => { setV(x); try { localStorage.setItem('gllview', x); } catch {} };
  // headlight effect: a soft beam follows the mouse over each card
  const beam = (e) => {
    const card = e.target.closest?.('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <>
      <div className="views" role="group" aria-label="Card layout">
        {[['l', 'Large'], ['s', 'Compact'], ['r', 'List']].map(([k, l]) => <button key={k} className={v === k ? 'on' : ''} onClick={() => set(k)}>{l}</button>)}
      </div>
      <div className={`grid v-${v}`} onMouseMove={beam}>
        {cars.map((c, i) => <div key={c.id} style={{ display: 'contents' }}><CarCard car={c} wa={wa} fav={favs.includes(c.id)} /></div>)}
      </div>
    </>
  );
}
