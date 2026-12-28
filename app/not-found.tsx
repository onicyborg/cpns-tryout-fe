import { FileQuestionMark } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { StatusPage } from '@/components/status-page';
import { buttonClass } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Halaman tidak ditemukan' };

export default function NotFound() {
  return (
    <StatusPage icon={FileQuestionMark} title="Halaman tidak ditemukan" text="Alamatnya mungkin salah ketik, atau halamannya sudah dipindah.">
      <Link href="/beranda" className={buttonClass()}>Ke Beranda</Link>
    </StatusPage>
  );
}
