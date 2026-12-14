import { createClient } from '@/lib/supabase-server';
import { addAdmin, removeAdmin } from '../actions-extra';
import DeleteButton from '@/components/DeleteButton';

export default async function Admins({ searchParams }) {
  const sp = await searchParams;
  const sb = await createClient();
  const { data, error } = await sb.rpc('list_admins');
  const admins = data || [];
  return (
    <>
      <h1>Admins</h1>
      {sp.err && <p className="notice err">{sp.err}</p>}
      {sp.ok && <p className="notice">Saved.</p>}
      {error && <p className="notice err">Admin list not available. Run the SQL from supabase/migration-3.sql in the Supabase SQL Editor.</p>}
      <form action={addAdmin} className="form adform" style={{ marginBottom: 18 }}>
        <label>Make someone an admin (they must already have an account on the site)
          <input type="email" name="email" required placeholder="name@example.com" />
        </label>
        <button className="btn sm">Add admin</button>
      </form>
      <div className="scroll"><table className="tbl">
        <thead><tr><th>Admin accounts</th><th /></tr></thead>
        <tbody>{admins.map((a) => (
          <tr key={a.admin_id}>
            <td>{a.admin_email}</td>
            <td><form action={removeAdmin}><input type="hidden" name="user" value={a.admin_id} /><DeleteButton message={`Remove admin access for ${a.admin_email}?`} label="Remove" /></form></td>
          </tr>
        ))}</tbody>
      </table></div>
    </>
  );
}
