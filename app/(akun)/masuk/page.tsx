import type { Metadata } from 'next';
import { SkipIfSignedIn } from '@/components/skip-if-signed-in';
import { LoginForm } from './form';

export const metadata: Metadata = { title: 'Masuk' };

export default function Page() {
  return <><SkipIfSignedIn /><LoginForm /></>;
}
