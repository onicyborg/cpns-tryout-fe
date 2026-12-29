'use client';

import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';

export const linkClass = 'inline-flex min-h-11 items-center rounded-tombol font-semibold text-indigo hover:underline hover:underline';

export function Heading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <>
      <h1 className="text-judul">{title}</h1>
      {children && <p className="mt-2 text-abu">{children}</p>}
    </>
  );
}

const tones = { indigo: 'bg-indigo-muda text-indigo', hijau: 'bg-hijau-muda text-hijau', merah: 'bg-merah-muda text-merah-teks' };
export function Badge({ icon: Icon, tone }: { icon: LucideIcon; tone: keyof typeof tones }) {
  return <span className={`mb-4 grid size-16 animate-muncul place-items-center rounded-panel ${tones[tone]}`}><Icon aria-hidden size={28} strokeWidth={1.75} /></span>;
}

export const BackToLogin = () => <Link href="/masuk" className={`${linkClass} mt-4`}>Kembali ke halaman masuk</Link>;
