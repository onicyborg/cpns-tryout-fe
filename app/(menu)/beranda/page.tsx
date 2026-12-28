import type { Metadata } from 'next';
import { HomeView } from './home';

export const metadata: Metadata = { title: 'Beranda' };

export default function Page() {
  return <HomeView />;
}
