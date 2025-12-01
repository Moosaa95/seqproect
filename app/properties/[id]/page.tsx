import { notFound } from 'next/navigation';
import { properties } from '@/lib/data';
import PropertyDetailClient from './PropertyDetailClient';

export default async function PropertyDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const property = properties.find(p => p.id === id);

  if (!property) {
    notFound();
  }

  return <PropertyDetailClient property={property} />;
}
