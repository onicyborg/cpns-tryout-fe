import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TryoutReview } from './review';

export const metadata: Metadata = { title: 'Pembahasan' };
type Props = { params: Promise<{ id: string; nomor: string }>; searchParams: Promise<{ semua?: string }> };

export default async function Page({ params, searchParams }: Props) {
  const { id, nomor } = await params;
  if (!/^[1-9]\d{0,2}$/.test(nomor)) notFound();
  return <TryoutReview id={id} position={Number(nomor)} all={(await searchParams).semua === '1'} />;
}
