'use client';
import { useEffect, useState } from 'react';
import CarCard from './CarCard';

export default function ResultsView({ cars, wa }) {
  const [v, setV] = useState('l');
  useEffect(() => { try { const x = localStorage.getItem('gllview'); if (x) setV(x); } catch {} }, []);
  const set = (x) => { setV(x); try { localStorage.setItem('gllview', x); } catch {} };
  return (
    <>
      <div className="views" role="group" aria-label="Card layout">
        {[['l', 'Large'], ['s', 'Compact'], ['r', 'List']].map(([k, l]) => <button key={k} className={v === k ? 'on' : ''} onClick={() => set(k)}>{l}</button>)}
      </div>
      <div className={`grid v-${v}`}>{cars.map((c) => <CarCard key={c.id} car={c} wa={wa} />)}</div>
    </>
  );
}
