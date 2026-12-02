import { notFound } from 'next/navigation';
import CarForm from '@/components/CarForm';
import { createClient } from '@/lib/supabase-server';

export default async function EditCar({ params }) {
  const { id } = await params;
  const sb = await createClient();
  const { data: car } = await sb.from('cars').select('*').eq('id', id).maybeSingle();
  if (!car) notFound();
  return (<><h1>Edit car</h1><CarForm car={car} /></>);
}
