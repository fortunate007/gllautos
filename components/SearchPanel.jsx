'use client';
import Link from 'next/link';
import { useState } from 'react';
import { TYPES, FUELS } from '@/lib/config';

const Y = new Date().getFullYear();
const YEARS = Array.from({ length: Y - 1999 }, (_, i) => Y - i);
const PRICES = [500000, 1000000, 1500000, 2000000, 3000000, 4000000, 5000000, 10000000];
const KMS = [25000, 50000, 75000, 100000, 150000, 200000];
const CCS = [1000, 1500, 2000, 2500, 3000, 4000, 6000];
const fmt = (n) => Number(n).toLocaleString('en-KE');

function href(sp, extra) {
  const p = new URLSearchParams();
  Object.entries({ ...sp, ...extra }).forEach(([k, v]) => { if (v && k !== 'page') p.set(k, v); });
  const q = p.toString();
  return (q ? `/?${q}` : '/') + '#find';
}

function Pair({ a, b, list, sp, unit = '', lo = 'Min', hi = 'Max' }) {
  const opt = (arr) => arr.map((v) => <option key={v} value={v}>{fmt(v)}{unit}</option>);
  return (
    <div className="pair">
      <select name={a} defaultValue={sp[a] || ''} aria-label={`${lo} ${a}`}><option value="">{lo}</option>{opt(list)}</select>
      <span>–</span>
      <select name={b} defaultValue={sp[b] || ''} aria-label={`${hi} ${b}`}><option value="">{hi}</option>{opt(list)}</select>
    </div>
  );
}

export default function SearchPanel({ facets, sp }) {
  const [make, setMake] = useState(sp.make || '');
  const models = make ? facets.models[make] || [] : [...new Set(Object.values(facets.models).flat())].sort();
  const tabs = Object.keys(TYPES).filter((t) => facets.types[t]);
  const clean = (e) => { [...e.target.elements].forEach((el) => { if (el.name && !el.value) el.disabled = true; }); };
  const rest = { ...sp }; delete rest.type;
  return (
    <section className="find wrap" id="find">
      <div className="fpanel">
        <div className="tabs">
          <Link scroll={false} className={`tab${sp.type ? '' : ' on'}`} href={href(rest, {})}>All stock</Link>
          {tabs.map((t) => <Link scroll={false} key={t} className={`tab${sp.type === t ? ' on' : ''}`} href={href(rest, { type: t })}>{TYPES[t]}</Link>)}
        </div>
        <div className="fbody">
          <div className="fhead">
            <div><span className="eyebrow">Vehicle search</span><h2>Find your next car</h2></div>
            <Link className="reset" href="/#find">✕ Reset conditions</Link>
          </div>
          <form action="/#find" method="get" onSubmit={clean}>
            {sp.type && <input type="hidden" name="type" value={sp.type} />}
            <div className="fgrid">
              <div className="fr"><label htmlFor="mk">Make</label>
                <select id="mk" name="make" value={make} onChange={(e) => setMake(e.target.value)}><option value="">-- Select make --</option>{facets.makes.map((m) => <option key={m}>{m}</option>)}</select></div>
              <div className="fr"><label htmlFor="md">Model</label>
                <select id="md" name="model" defaultValue={sp.model || ''} key={make}><option value="">-- Select model --</option>{models.map((m) => <option key={m}>{m}</option>)}</select></div>
              <div className="fr"><label>Year</label><Pair a="ymin" b="ymax" list={YEARS} sp={sp} lo="From" hi="To" /></div>
              <div className="fr"><label>Price (KES)</label><Pair a="min" b="max" list={PRICES} sp={sp} /></div>
              <div className="fr"><label>Mileage</label><Pair a="mmin" b="mmax" list={KMS} sp={sp} unit=" km" /></div>
              <div className="fr"><label>Engine size</label><Pair a="cmin" b="cmax" list={CCS} sp={sp} unit=" cc" /></div>
              <div className="fr"><label htmlFor="fu">Fuel</label>
                <select id="fu" name="fuel" defaultValue={sp.fuel || ''}><option value="">Any fuel</option>{FUELS.map((f) => <option key={f}>{f}</option>)}</select></div>
            </div>
            <button className="btn go" type="submit">🔍 Search cars</button>
          </form>
        </div>
      </div>
    </section>
  );
}
