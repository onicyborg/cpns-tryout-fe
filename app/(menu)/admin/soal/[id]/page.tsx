import type { Metadata } from 'next';
import { QuestionDetail } from './detail';

export const metadata: Metadata = { title: 'Detail soal' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <QuestionDetail id={(await params).id} />;
}
