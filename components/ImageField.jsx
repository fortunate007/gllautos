'use client';
import { useState } from 'react';
import { browserDb } from '@/lib/supabase-browser';

async function shrink(file) {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') return file;
  try {
    const bmp = await createImageBitmap(file);
    const r = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * r); c.height = Math.round(bmp.height * r);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.82));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : file;
  } catch { return file; }
}

export default function ImageField({ name, defaultValue = '', folder = 'misc', label = 'Image' }) {
  const [url, setUrl] = useState(defaultValue || '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function onFile(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true); setErr('');
    const file = await shrink(f);
    const sb = browserDb();
    const path = `${folder}/${crypto.randomUUID()}.${(file.name.split('.').pop() || 'jpg').toLowerCase()}`;
    const { error } = await sb.storage.from('cars').upload(path, file, { cacheControl: '31536000', upsert: false });
    if (error) setErr(`Upload failed: ${error.message}`);
    else setUrl(sb.storage.from('cars').getPublicUrl(path).data.publicUrl);
    setBusy(false); e.target.value = '';
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} />
      <label>{label}<input type="file" accept="image/*" onChange={onFile} disabled={busy} /></label>
      {busy && <p className="muted" style={{ marginTop: 8 }}>Uploading…</p>}
      {err && <p className="notice err" style={{ marginTop: 8 }}>{err}</p>}
      {url && (
        <div className="photos" style={{ marginTop: 10 }}>
          <div><img src={url} alt="" /><button type="button" className="mini danger" onClick={() => setUrl('')}>Remove</button></div>
        </div>
      )}
    </div>
  );
}
