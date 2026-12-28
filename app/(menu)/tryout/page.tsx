import type { Metadata } from 'next';
import { ChooseTryout } from './choose';

export const metadata: Metadata = { title: 'Pilih tryout' };

export default function Page() {
  return <ChooseTryout />;
}
