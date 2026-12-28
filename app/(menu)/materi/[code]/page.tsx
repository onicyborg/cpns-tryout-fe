import type { Metadata } from 'next';
import { MaterialView } from './material';

export const metadata: Metadata = { title: 'Materi' };

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  return <MaterialView code={(await params).code} />;
}
