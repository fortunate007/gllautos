'use client';
import { useState } from 'react';
import { browserDb } from '@/lib/supabase-browser';
import { saveCar } from '@/app/admin/actions';
import { TYPES, FUELS, TRANSMISSIONS } from '@/lib/config';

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

export default function CarForm({ car }) {
  const [images, setImages] = useState(car?.images || []);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const v = (k) => car?.[k] ?? '';

  async function onFiles(e) {
    const files = [...e.target.files];
    if (!files.length) return;
    setBusy(true); setErr('');
    const sb = browserDb(); const urls = [];
    for (const f of files) {
      const file = await shrink(f);
      const path = `${crypto.randomUUID()}.${(file.name.split('.').pop() || 'jpg').toLowerCase()}`;
      const { error } = await sb.storage.from('cars').upload(path, file, { cacheControl: '31536000', upsert: false });
      if (error) setErr(`Upload failed: ${error.message}`); else urls.push(sb.storage.from('cars').getPublicUrl(path).data.publicUrl);
    }
    setImages((p) => [...p, ...urls]); setBusy(false); e.target.value = '';
  }
  const main = (k) => setImages((p) => [p[k], ...p.filter((_, j) => j !== k)]);
  const drop = (k) => setImages((p) => p.filter((_, j) => j !== k));

  return (
    <form action={saveCar} className="form adform">
      {car && <input type="hidden" name="id" value={car.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <label>Title *<input name="title" required defaultValue={v('title')} placeholder="2019 Toyota Harrier" /></label>
      <div className="g2">
        <label>Make<input name="make" defaultValue={v('make')} placeholder="Toyota" /></label>
        <label>Model<input name="model" defaultValue={v('model')} placeholder="Harrier" /></label>
        <label>Year<input name="year" inputMode="numeric" defaultValue={v('year')} /></label>
        <label>Price (KES)<input name="price" inputMode="numeric" defaultValue={v('price')} /></label>
        <label>Deposit (KES, local stock; blank = automatic)<input name="deposit" inputMode="numeric" defaultValue={v('deposit')} /></label>
        <label>Monthly installment (KES; blank = automatic)<input name="monthly_installment" inputMode="numeric" defaultValue={v('monthly_installment')} /></label>
        <label>Number of months (blank = automatic)<input name="installment_months" inputMode="numeric" defaultValue={v('installment_months')} /></label>
        <label>CIF value (KES, for the duty breakdown)<input name="cif" inputMode="numeric" defaultValue={v('cif')} /></label>
        <label>Mileage (km)<input name="mileage" inputMode="numeric" defaultValue={v('mileage')} /></label>
        <label>Engine size (cc)<input name="engine_cc" inputMode="numeric" defaultValue={v('engine_cc')} /></label>
        <label>Seats<input name="seats" inputMode="numeric" defaultValue={v('seats')} /></label>
        <label>Colour<input name="color" defaultValue={v('color')} /></label>
        <label>Fuel<select name="fuel" defaultValue={v('fuel')}><option value="">Select</option>{FUELS.map((f) => <option key={f}>{f}</option>)}</select></label>
        <label>Transmission<select name="transmission" defaultValue={v('transmission')}><option value="">Select</option>{TRANSMISSIONS.map((f) => <option key={f}>{f}</option>)}</select></label>
        <label>Location<input name="location" defaultValue={v('location')} placeholder="Nairobi" /></label>
        <label>Type<select name="type" defaultValue={v('type') || 'in_stock'}>{Object.entries(TYPES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
        <label>Status<select name="status" defaultValue={v('status') || 'available'}><option value="available">Available</option><option value="sold">Sold</option><option value="hidden">Hidden</option></select></label>
        <label>Featured in banner<select name="featured" defaultValue={car?.featured ? '1' : '0'}><option value="0">No</option><option value="1">Yes</option></select></label>
      </div>
      <label>Description<textarea name="description" rows={5} defaultValue={v('description')} /></label>
      <div>
        <label>Photos (the first one is the main photo)<input type="file" accept="image/*" multiple onChange={onFiles} disabled={busy} /></label>
        {busy && <p className="muted" style={{ marginTop: 8 }}>Uploading and optimising…</p>}
        {err && <p className="notice err" style={{ marginTop: 8 }}>{err}</p>}
        <div className="photos" style={{ marginTop: 10 }}>
          {images.map((src, k) => (
            <div key={src}><img src={src} alt="" />
              {k === 0 ? <strong style={{ fontSize: 12 }}>Main</strong> : <button type="button" className="mini" onClick={() => main(k)}>Make main</button>}
              <button type="button" className="mini danger" onClick={() => drop(k)}>Remove</button></div>
          ))}
        </div>
      </div>
      <button className="btn block" disabled={busy}>{car ? 'Save changes' : 'Publish car'}</button>
    </form>
  );
}
