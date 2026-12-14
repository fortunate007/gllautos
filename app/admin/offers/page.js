import Link from 'next/link';
import { createClient } from '@/lib/supabase-server';
import { offerAction } from '../actions-extra';
import DeleteButton from '@/components/DeleteButton';

function Act({ id, d, label }) {
  return <form action={offerAction}><input type="hidden" name="id" value={id} /><input type="hidden" name="do" value={d} /><button className="mini">{label}</button></form>;
}
const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-KE', { dateStyle: 'medium' }) : '');

export default async function Offers({ searchParams }) {
  const sp = await searchParams;
  const sb = await createClient();
  const { data, error } = await sb.from('offers').select('*').order('sort', { ascending: true }).order('created_at', { ascending: false });
  const offers = data || [];
  return (
    <>
      <h1>Offers</h1>
      {sp.err && <p className="notice err">{sp.err}</p>}
      {error && <p className="notice err">Offers table not found. Run the SQL from supabase/migration-3.sql in the Supabase SQL Editor.</p>}
      <div className="tools"><Link className="btn sm" href="/admin/offers/new">+ Add offer</Link></div>
      {offers.length === 0 && !error && <p className="muted">No offers yet. Click “Add offer”.</p>}
      {offers.map((o) => (
        <div className="acar" key={o.id}>
          {o.image ? <img src={o.image} alt="" /> : <img alt="" />}
          <div>
            <strong>{o.title}</strong><br />
            <span className="muted" style={{ fontSize: 14 }}>{o.badge}</span><br />
            <span className={`chip ${o.active ? 'g' : ''}`}>{o.active ? 'active' : 'off'}</span>
            {(o.starts_on || o.ends_on) && <span className="chip">{fmt(o.starts_on) || 'now'} to {fmt(o.ends_on) || 'no end date'}</span>}
          </div>
          <div className="ops">
            <Link className="mini" href={`/admin/offers/${o.id}`}>Edit</Link>
            {o.active ? <Act id={o.id} d="off" label="Switch off" /> : <Act id={o.id} d="on" label="Switch on" />}
            <form action={offerAction}><input type="hidden" name="id" value={o.id} /><input type="hidden" name="do" value="delete" /><DeleteButton message="Delete this offer permanently?" /></form>
          </div>
        </div>
      ))}
    </>
  );
}
