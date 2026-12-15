'use client';
import { useState } from 'react';

export default function ShareRow({ title }) {
  const [copied, setCopied] = useState(false);
  const wa = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`, '_blank', 'noopener');
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  return (
    <div className="bp-share">
      <button type="button" onClick={wa}>Share on WhatsApp</button>
      <button type="button" onClick={copy}>{copied ? 'Link copied ✓' : 'Copy link'}</button>
    </div>
  );
}
