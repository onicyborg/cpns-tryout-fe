import type { Metadata } from 'next';
import { HistoryView } from './history';

export const metadata: Metadata = { title: 'Riwayat' };

export default function Page() {
  return <HistoryView />;
}
