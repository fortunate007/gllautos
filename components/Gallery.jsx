'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Gallery({ images, title }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  if (!images?.length) return <div className="cmain"><span className="noimg">Photos coming soon</span></div>;
  const go = (n) => setI((n + images.length) % images.length);
  return (
    <div className="cgal">
      <div className="cmain" onClick={() => setOpen(true)}><Image src={images[i]} alt={title} fill priority sizes="(max-width:900px) 100vw, 640px" /></div>
      {images.length > 1 && (
        <div className="thumbs">{images.map((src, k) => (
          <button key={src} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Photo ${k + 1}`}><Image src={src} alt="" fill sizes="90px" /></button>
        ))}</div>
      )}
      {open && (
        <div className="light" onClick={() => setOpen(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <Image src={images[i]} alt={title} fill sizes="100vw" />
            {images.length > 1 && <button style={{ left: 8, top: '50%' }} onClick={() => go(i - 1)} aria-label="Previous">‹</button>}
            {images.length > 1 && <button style={{ right: 8, top: '50%' }} onClick={() => go(i + 1)} aria-label="Next">›</button>}
            <button style={{ right: 8, top: 8 }} onClick={() => setOpen(false)} aria-label="Close">×</button>
          </div>
        </div>
      )}
    </div>
  );
}
