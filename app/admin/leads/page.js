import { createClient } from '@/lib/supabase-server';
import { updateLead, deleteLead } from '../actions';
import DeleteButton from '@/components/DeleteButton';

export default async function Leads() {
  const sb = await createClient();
  const { data } = await sb.from('leads').select('*, cars(title)').order('created_at', { ascending: false }).limit(300);
  const leads = data || [];
  return (
    <>
      <h1>Leads</h1>
      {leads.length === 0 && <p className="muted">No enquiries yet.</p>}
      <div className="scroll"><table className="tbl">
        <thead><tr><th>Date</th><th>Type</th><th>Contact</th><th>Details</th><th>Status</th><th /></tr></thead>
        <tbody>{leads.map((l) => (
          <tr key={l.id}>
            <td>{new Date(l.created_at).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}</td>
            <td><span className="chip">{l.kind}</span></td>
            <td><strong>{l.name}</strong><br /><a href={`https://wa.me/${l.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener">{l.phone}</a>{l.email && <><br />{l.email}</>}</td>
            <td>{l.cars?.title && <><strong>{l.cars.title}</strong><br /></>}{l.message}{Object.entries(l.extra || {}).map(([k, v]) => <div key={k} className="muted" style={{ fontSize: 13 }}>{k}: {v}</div>)}</td>
            <td><form action={updateLead} style={{ display: 'flex', gap: 6 }}><input type="hidden" name="id" value={l.id} />
              <select name="status" defaultValue={l.status} style={{ minHeight: 34 }}><option value="new">new</option><option value="contacted">contacted</option><option value="closed">closed</option></select>
              <button className="mini">Save</button></form></td>
            <td><form action={deleteLead}><input type="hidden" name="id" value={l.id} /><DeleteButton message="Delete this lead?" label="×" /></form></td>
          </tr>
        ))}</tbody>
      </table></div>
    </>
  );
}
