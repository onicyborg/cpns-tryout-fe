import type { Metadata } from 'next';
import { ResultView } from './result';

export const metadata: Metadata = { title: 'Hasil tryout' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <ResultView id={(await params).id} />;
}
