'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TYPES, fmtKES, waLink, carMsg, specRows } from '@/lib/config';

export default function Carousel({ cars, ms, wa }) {
  const [list, setList] = useState(cars);
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  const [x0, setX0] = useState(null);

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

  return (
    <section className="zc" aria-label="Featured cars">
      <div className="wrap">
        <div className="zcard" onTouchStart={(e) => setX0(e.touches[0].clientX)} onTouchEnd={touchEnd}>
          <div className="zslides">
            {list.map((c, k) => (
              <div key={c.id} className={`zs${k === i ? ' on' : ''}`} aria-hidden={k !== i}>
                <Link href={`/cars/${c.slug}`} className="zimg" tabIndex={k === i ? 0 : -1}>
                  <Image src={c.images[0]} alt={c.title} fill sizes="(max-width:900px) 100vw, 640px" priority={k === 0} />
                </Link>
                <div className="zinfo">
                  <span className="zk">Featured · {TYPES[c.type] || 'Car'}</span>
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
          {list.length > 1 && <div className="zbar"><span key={`${i}-${tick}`} style={{ animationDuration: `${ms}ms` }} /></div>}
        </div>
        {list.length > 1 && (
          <div className="zctl">
            <button className="zb" aria-label="Previous car" onClick={() => go(i - 1)}>‹</button>
            <div className="zdots">{list.map((_, k) => <button key={k} className={k === i ? 'on' : ''} aria-label={`Show car ${k + 1}`} onClick={() => go(k)} />)}</div>
            <button className="zb" aria-label="Next car" onClick={() => go(i + 1)}>›</button>
          </div>
        )}
      </div>
    </section>
  );
}
