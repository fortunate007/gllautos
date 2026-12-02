import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { getPosts } from '@/lib/db';
export const metadata = { title: 'Blog', description: 'Car buying and importing tips from GLL Motors.' };

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <PageHero title="Blog" text="Tips and news on buying and importing cars in Kenya." />
      <div className="wrap page">
        {posts.length === 0 && <p className="muted">New articles are coming soon.</p>}
        <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))' }}>
          {posts.map((p) => <Link key={p.id} href={`/blog/${p.slug}`} className="step"><b>{p.title}</b>{p.excerpt}</Link>)}
        </div>
      </div>
    </>
  );
}
