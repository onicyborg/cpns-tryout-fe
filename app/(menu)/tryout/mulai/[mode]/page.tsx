import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Mode } from '@/lib/types';
import { Rules } from './rules';

export const metadata: Metadata = { title: 'Sebelum mulai' };
const MODES: Record<string, Mode> = { full: 'FULL', twk: 'TWK', tiu: 'TIU', tkp: 'TKP' };

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  const mode = MODES[(await params).mode];
  if (!mode) notFound();
  return <Rules mode={mode} />;
}
