import type { Metadata } from 'next';
import { PracticeView } from './practice';

export const metadata: Metadata = { title: 'Latihan' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <PracticeView id={(await params).id} />;
}
