import Link from 'next/link';
import { getPosts } from '@/lib/db';

export const metadata = { title: 'Blog', description: 'Car importing tips, news and guides from GLL Motors.' };

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <header className="blog-banner">
        <div className="blog-banner-in wrap">
          <h1>The GLL Motors Blog</h1>
          <p>Car importing tips, news and guides from our team.</p>
        </div>
      </header>
      <section className="wrap" style={{ padding: '28px 0 44px' }}>
        {posts.length === 0 && <p className="muted">No posts yet. Check back soon.</p>}
        <div className="blog-grid">
          {posts.map((p) => (
            <Link href={`/blog/${p.slug}`} className="blog-card" key={p.id}>
              {p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span className="blog-ph" />}
              <span className="blog-card-body">
                <small>{new Date(p.created_at).toLocaleDateString('en-KE', { dateStyle: 'medium' })}</small>
                <strong>{p.title}</strong>
                {p.excerpt && <span>{p.excerpt}</span>}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
