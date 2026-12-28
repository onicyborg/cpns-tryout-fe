import type { Metadata } from 'next';
import { MaterialIndex } from './index-view';

export const metadata: Metadata = { title: 'Materi' };

export default function Page() {
  return <MaterialIndex />;
}
