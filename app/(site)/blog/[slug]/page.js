import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts } from '@/lib/db';
import ArticleBody from '@/components/ArticleBody';
import PrintButton from '@/components/PrintButton';

const slugOf = async (params) => Object.values(await params)[0];

export async function generateMetadata({ params }) {
  const post = await getPost(await slugOf(params));
  if (!post) return {};
  return {
    title: post.title,
    description: (post.excerpt || '').slice(0, 160),
    openGraph: { images: post.cover ? [post.cover] : [] },
  };
}

export default async function PostPage({ params }) {
  const post = await getPost(await slugOf(params));
  if (!post) notFound();
  const more = (await getPosts()).filter((x) => x.id !== post.id).slice(0, 3);
  const date = new Date(post.created_at).toLocaleDateString('en-KE', { dateStyle: 'long' });
  return (
    <>
      <header className="blog-banner" style={post.cover ? { backgroundImage: `url("${post.cover}")` } : undefined}>
        <div className="blog-banner-in wrap">
          <Link href="/blog" className="blog-back">← All posts</Link>
          <h1>{post.title}</h1>
          <p className="blog-meta">{date}</p>
        </div>
      </header>
      <article className="wrap blog-article">
        {post.excerpt && <p className="blog-lead">{post.excerpt}</p>}
        <ArticleBody text={post.body} />
        <div className="blog-print"><PrintButton /></div>
      </article>
      {more.length > 0 && (
        <section className="wrap blog-more" style={{ paddingBottom: 44 }}>
          <h2 style={{ fontSize: 24, marginBottom: 14 }}>More from the blog</h2>
          <div className="blog-grid">
            {more.map((p) => (
              <Link href={`/blog/${p.slug}`} className="blog-card" key={p.id}>
                {p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span className="blog-ph" />}
                <span className="blog-card-body"><strong>{p.title}</strong></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
