import type { Metadata } from 'next';
import { ForgotPassword } from './form';

export const metadata: Metadata = { title: 'Lupa kata sandi' };

export default function Page() {
  return <ForgotPassword />;
}
