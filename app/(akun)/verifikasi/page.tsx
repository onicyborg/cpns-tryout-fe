import type { Metadata } from 'next';
import { VerifyEmail } from './form';

export const metadata: Metadata = { title: 'Verifikasi email' };

export default function Page() {
  return <VerifyEmail />;
}
