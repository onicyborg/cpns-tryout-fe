import type { Metadata } from 'next';
import { RegisterForm } from './form';

export const metadata: Metadata = { title: 'Buat akun' };

export default function Page() {
  return <RegisterForm />;
}
