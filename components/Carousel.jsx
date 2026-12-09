'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TYPES, fmtKES, waLink, carMsg, specRows } from '@/lib/config';

export default function Carousel({ cars, ms, wa, children }) {
  const [list, setList] = useState(cars);
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  const [x0, setX0] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const a = [...cars];
    for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
    setList(a); setI(0);
  }, [cars]);

  useEffect(() => {
    if (list.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % list.length), ms);
    return () => clearInterval(t);
  }, [list, ms, tick]);

  const go = (n) => { setI((n + list.length) % list.length); setTick((t) => t + 1); };
  const touchEnd = (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
    setX0(null);
  };
  // spotlight + 3D tilt follow the mouse
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`); el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
  };
  const leave = () => { const el = ref.current; if (!el) return; ['--rx', '--ry'].forEach((p) => el.style.setProperty(p, '0deg')); };

  return (
    <section className="zc" aria-label="Featured cars" ref={ref} onMouseMove={move} onMouseLeave={leave}>
      <div className="wrap">
        {children}
        <div className="zcard" onTouchStart={(e) => setX0(e.touches[0].clientX)} onTouchEnd={touchEnd}>
          <div className="zslides">
            {list.map((c, k) => (
              <div key={c.id} className={`zs${k === i ? ' on' : ''}`} aria-hidden={k !== i}>
                <Link href={`/cars/${c.slug}`} className="zimg" tabIndex={k === i ? 0 : -1}>
                  <Image src={c.images[0]} alt={c.title} fill sizes="(max-width:900px) 100vw, 640px" priority={k === 0} />
                  <span className="plate"><b>KE</b>{TYPES[c.type] || 'CAR'}</span>
                </Link>
                <div className="zinfo">
                  <span className="zk">{[c.year, c.make].filter(Boolean).join(' · ') || 'Car'}</span>
                  <h2><Link href={`/cars/${c.slug}`}>{c.title}</Link></h2>
                  <div className="zprice">{fmtKES(c.price)}</div>
                  <dl className="dl">{specRows(c).map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
                  {c.description && <p className="zdesc">{c.description}</p>}
                  <div className="zbtns">
                    <a className="btn wa" href={waLink(wa, carMsg(c))} target="_blank" rel="noopener">Inquire on WhatsApp</a>
                    <Link className="btn ol" href={`/cars/${c.slug}`}>View details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {list.length > 1 && (
          <div className="zctl">
            <button className="zb" aria-label="Previous car" onClick={() => go(i - 1)}>‹</button>
            <div className="gauge" key={`${i}-${tick}`} style={{ '--ms': `${ms}ms` }} aria-hidden="true">
              <svg viewBox="0 0 120 72">
                <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stopColor="#B58A3C" /><stop offset="1" stopColor="#F1D58A" /></linearGradient></defs>
                <path className="g-track" d="M10 62 A50 50 0 0 1 110 62" />
                <path className="g-fill" d="M10 62 A50 50 0 0 1 110 62" pathLength="100" />
                <g className="g-needle"><line x1="60" y1="62" x2="60" y2="24" /></g>
                <circle cx="60" cy="62" r="5" />
              </svg>
              <span className="g-num">{i + 1}<small> / {list.length}</small></span>
            </div>
            <button className="zb" aria-label="Next car" onClick={() => go(i + 1)}>›</button>
          </div>
        )}
      </div>
    </section>
  );
}
