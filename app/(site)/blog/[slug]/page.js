import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { getPost } from '@/lib/db';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getPost(slug);
  return p ? { title: p.title, description: p.excerpt || undefined } : {};
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();
  return (
    <>
      <PageHero title={p.title} />
      <div className="wrap page"><article className="prose"><p style={{ whiteSpace: 'pre-line' }}>{p.body}</p></article></div>
    </>
  );
}
