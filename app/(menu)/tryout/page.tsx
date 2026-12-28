import type { Metadata } from 'next';
import { Placeholder } from '@/components/placeholder';

export const metadata: Metadata = { title: 'Tryout' };

export default function Page() {
  return <Placeholder title="Tryout" />;
}
