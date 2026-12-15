import Link from 'next/link';
import { getPosts } from '@/lib/db';

export const metadata = { title: 'Blog', description: 'Car importing tips, news and guides from GLL Motors.' };

export default async function Blog() {
  const posts = await getPosts();
  const [first, ...rest] = posts;
  return (
    <>
      <header className="bl-hero">
        <div className="bl-hero-in wrap">
          <span className="bp-chip">Insights</span>
          <h1>The GLL Motors Blog</h1>
          <p>Car importing tips, news and guides from our team. Click a headline to read the full article.</p>
        </div>
      </header>
      <section className="wrap bl-wrap">
        {posts.length === 0 && <p className="muted">No posts yet. Check back soon.</p>}
        {first && (
          <Link href={`/blog/${first.slug}`} className="bl-feature">
            <span className="bl-feature-img">{first.cover ? <img src={first.cover} alt="" /> : <span className="bl-ph" />}</span>
            <span className="bl-feature-body">
              <strong>{first.title}</strong>
              <b className="bl-arrow">→</b>
            </span>
          </Link>
        )}
        <div className="bl-grid">
          {rest.map((p) => (
            <Link href={`/blog/${p.slug}`} className="bl-card" key={p.id}>
              <span className="bl-card-img">{p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span className="bl-ph" />}</span>
              <span className="bl-card-body">
                <strong>{p.title}</strong>
                <b className="bl-arrow">→</b>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
