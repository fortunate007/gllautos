import Link from 'next/link';
import { createClient } from '@/lib/supabase-server';
import { carAction } from './actions';
import DeleteButton from '@/components/DeleteButton';
import { fmtKES, TYPES } from '@/lib/config';

function Act({ id, d, label }) {
  return <form action={carAction}><input type="hidden" name="id" value={id} /><input type="hidden" name="do" value={d} /><button className="mini">{label}</button></form>;
}

export default async function Admin({ searchParams }) {
  const sp = await searchParams;
  const sb = await createClient();
  let q = sb.from('cars').select('*').order('created_at', { ascending: false }).limit(300);
  if (sp.q) q = q.ilike('title', `%${String(sp.q).replace(/[%,()]/g, ' ')}%`);
  const { data } = await q;
  const cars = data || [];
  const sold = cars.filter((c) => c.status === 'sold').length, hidden = cars.filter((c) => c.status === 'hidden').length;
  return (
    <>
      <h1>Cars</h1>
      <div className="stats">
        <div className="stat"><b>{cars.length - sold - hidden}</b><span>Available</span></div>
        <div className="stat"><b>{sold}</b><span>Sold</span></div>
        <div className="stat"><b>{hidden}</b><span>Hidden</span></div>
        <div className="stat"><b>{cars.length}</b><span>Total</span></div>
      </div>
      <div className="tools">
        <Link className="btn sm" href="/admin/cars/new">+ Add car</Link>
        <form><input name="q" defaultValue={sp.q || ''} placeholder="Find a car by name" /><button className="btn sm">Find</button></form>
      </div>
      {cars.map((c) => (
        <div className="acar" key={c.id}>
          {c.images?.[0] ? <img src={c.images[0]} alt="" /> : <img alt="" />}
          <div>
            <strong>{c.title}</strong><br /><span className="muted" style={{ fontSize: 14 }}>{fmtKES(c.price)}</span><br />
            <span className={`chip ${c.status === 'available' ? 'g' : c.status === 'sold' ? 'r' : ''}`}>{c.status}</span>
            {c.featured && <span className="chip y">featured</span>}<span className="chip">{TYPES[c.type] || c.type}</span>
          </div>
          <div className="ops">
            <Link className="mini" href={`/admin/cars/${c.id}`}>Edit</Link>
            {c.status === 'sold' ? <Act id={c.id} d="avail" label="Mark available" /> : <Act id={c.id} d="sold" label="Mark sold" />}
            {c.featured ? <Act id={c.id} d="unfeature" label="Unfeature" /> : <Act id={c.id} d="feature" label="Feature" />}
            {c.status === 'hidden' ? <Act id={c.id} d="show" label="Publish" /> : <Act id={c.id} d="hide" label="Hide" />}
            <form action={carAction}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="do" value="delete" /><DeleteButton message="Delete this car permanently?" /></form>
          </div>
        </div>
      ))}
      {cars.length === 0 && <p className="muted">No cars yet. Click “Add car”.</p>}
    </>
  );
}
