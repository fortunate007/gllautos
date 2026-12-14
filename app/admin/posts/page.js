import Link from 'next/link';
import { createClient } from '@/lib/supabase-server';
import { postAction } from '../actions-extra';
import DeleteButton from '@/components/DeleteButton';

function Act({ id, d, label }) {
  return <form action={postAction}><input type="hidden" name="id" value={id} /><input type="hidden" name="do" value={d} /><button className="mini">{label}</button></form>;
}

export default async function Posts({ searchParams }) {
  const sp = await searchParams;
  const sb = await createClient();
  const { data } = await sb.from('posts').select('*').order('created_at', { ascending: false });
  const posts = data || [];
  return (
    <>
      <h1>Blog posts</h1>
      {sp.err && <p className="notice err">{sp.err}</p>}
      <div className="tools"><Link className="btn sm" href="/admin/posts/new">+ Add post</Link></div>
      {posts.length === 0 && <p className="muted">No posts yet. Click “Add post”.</p>}
      <div className="scroll"><table className="tbl">
        <thead><tr><th>Title</th><th>Status</th><th>Date</th><th /></tr></thead>
        <tbody>{posts.map((p) => (
          <tr key={p.id}>
            <td><strong>{p.title}</strong></td>
            <td><span className={`chip ${p.published ? 'g' : ''}`}>{p.published ? 'published' : 'draft'}</span></td>
            <td>{new Date(p.created_at).toLocaleDateString('en-KE', { dateStyle: 'medium' })}</td>
            <td><div className="ops">
              <Link className="mini" href={`/admin/posts/${p.id}`}>Edit</Link>
              {p.published ? <Act id={p.id} d="unpublish" label="Unpublish" /> : <Act id={p.id} d="publish" label="Publish" />}
              <form action={postAction}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="do" value="delete" /><DeleteButton message="Delete this post permanently?" /></form>
            </div></td>
          </tr>
        ))}</tbody>
      </table></div>
    </>
  );
}
