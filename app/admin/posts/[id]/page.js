import { notFound } from 'next/navigation';
import PostForm from '@/components/PostForm';
import { createClient } from '@/lib/supabase-server';

export default async function EditPost({ params }) {
  const { id } = await params;
  const sb = await createClient();
  const { data: post } = await sb.from('posts').select('*').eq('id', id).maybeSingle();
  if (!post) notFound();
  return (<><h1>Edit blog post</h1><PostForm post={post} /></>);
}
