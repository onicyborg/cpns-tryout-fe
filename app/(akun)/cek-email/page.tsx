import type { Metadata } from 'next';
import { CheckEmail } from './form';

export const metadata: Metadata = { title: 'Cek emailmu' };

export default function Page() {
  return <CheckEmail />;
}
