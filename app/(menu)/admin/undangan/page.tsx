import type { Metadata } from 'next';
import { InviteView } from './view';

export const metadata: Metadata = { title: 'Kode undangan' };

export default function Page() {
  return <InviteView />;
}
