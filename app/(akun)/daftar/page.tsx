import type { Metadata } from 'next';
import { SkipIfSignedIn } from '@/components/skip-if-signed-in';
import { RegisterForm } from './form';

export const metadata: Metadata = { title: 'Buat akun' };

export default function Page() {
  return <><SkipIfSignedIn /><RegisterForm /></>;
}
