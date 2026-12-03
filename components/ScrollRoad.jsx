'use client';
import { useEffect, useRef } from 'react';

// A thin gold "road" at the very top; a little car drives along it as you scroll
export default function ScrollRoad() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      ref.current?.style.setProperty('--p', max > 0 ? h.scrollTop / max : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <div className="road-bar" ref={ref} aria-hidden="true">
      <i />
      <svg className="road-car" viewBox="0 0 40 18" width="30" height="14"><path fill="currentColor" d="M2 12c0-1.6.9-2.5 2.6-2.9L9 6.2C10 5.4 11.2 5 12.6 5h10.2c1.5 0 2.7.5 3.8 1.4l3.6 3c1.9.3 3.8.9 3.8 2.8V14H2z" /><circle cx="11" cy="14.5" r="2.7" fill="#0E1A2B" stroke="currentColor" strokeWidth="1.2" /><circle cx="29" cy="14.5" r="2.7" fill="#0E1A2B" stroke="currentColor" strokeWidth="1.2" /></svg>
    </div>
  );
}
