import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts } from '@/lib/db';
import { readMins, headingsOf } from '@/lib/article';
import ArticleBody from '@/components/ArticleBody';
import PrintButton from '@/components/PrintButton';
import ShareRow from '@/components/ShareRow';
import ReadingProgress from '@/components/ReadingProgress';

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
  const toc = headingsOf(post.body).filter((h) => h.level === 2);
  return (
    <>
      <ReadingProgress />
      <header className={`bp-hero${post.cover ? ' has-img' : ''}`} style={post.cover ? { backgroundImage: `url("${post.cover}")` } : undefined}>
        <div className="bp-hero-in wrap">
          <Link href="/blog" className="bp-back">← All posts</Link>
          <span className="bp-chip">GLL Motors Blog</span>
          <h1>{post.title}</h1>
          <p className="bp-meta"><span>{date}</span><i /><span>{readMins(post.body)} min read</span></p>
        </div>
      </header>

      <div className="wrap bp-layout">
        <aside className="bp-side">
          {toc.length > 0 && (
            <nav className="bp-toc">
              <strong>In this article</strong>
              <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
            </nav>
          )}
          <div className="bp-tools"><ShareRow title={post.title} /><PrintButton /></div>
        </aside>

        <article className="bp-article">
          {post.excerpt && <p className="bp-lead">{post.excerpt}</p>}
          <ArticleBody text={post.body} />
          <div className="bp-cta">
            <div>
              <h2>Thinking of importing your next car?</h2>
              <p>Tell us the model and your budget. We reply with the full landed cost and the timeline.</p>
            </div>
            <Link href="/#quote" className="bp-cta-btn">Get a free quote</Link>
          </div>
        </article>
      </div>

      {more.length > 0 && (
        <section className="wrap bp-more">
          <h2>Keep reading</h2>
          <div className="bl-grid">
            {more.map((p) => (
              <Link href={`/blog/${p.slug}`} className="bl-card" key={p.id}>
                <span className="bl-card-img">{p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span className="bl-ph" />}</span>
                <span className="bl-card-body"><strong>{p.title}</strong><b className="bl-arrow">→</b></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
