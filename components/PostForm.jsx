import ImageField from './ImageField';
import { savePost } from '@/app/admin/actions-extra';

export default function PostForm({ post }) {
  const v = (k) => post?.[k] ?? '';
  return (
    <form action={savePost} className="form adform">
      {post && <input type="hidden" name="id" value={post.id} />}
      <label>Title *<input name="title" required defaultValue={v('title')} /></label>
      <label>Summary (shown on the blog list)<textarea name="excerpt" rows={3} defaultValue={v('excerpt')} /></label>
      <ImageField name="cover" label="Cover image" folder="blog" defaultValue={v('cover')} />
      <label>Article (leave a blank line between paragraphs)<textarea name="body" rows={16} defaultValue={v('body')} /></label>
      <label>Status
        <select name="published" defaultValue={post ? (post.published ? '1' : '0') : '1'}>
          <option value="1">Published</option>
          <option value="0">Draft (hidden from the site)</option>
        </select>
      </label>
      <button className="btn block">{post ? 'Save changes' : 'Publish post'}</button>
    </form>
  );
}
