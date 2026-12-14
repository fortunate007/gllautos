import { notFound } from 'next/navigation';
import OfferForm from '@/components/OfferForm';
import { createClient } from '@/lib/supabase-server';

export default async function EditOffer({ params }) {
  const { id } = await params;
  const sb = await createClient();
  const { data: offer } = await sb.from('offers').select('*').eq('id', id).maybeSingle();
  if (!offer) notFound();
  return (<><h1>Edit offer</h1><OfferForm offer={offer} /></>);
}
