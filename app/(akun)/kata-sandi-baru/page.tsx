import type { Metadata } from 'next';
import { ResetPassword } from './form';

export const metadata: Metadata = { title: 'Buat kata sandi baru' };

export default function Page() {
  return <ResetPassword />;
}
