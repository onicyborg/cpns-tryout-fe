'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Avatar } from '@/components/navigation';
import { buttonClass } from '@/components/ui/button';
import { checkSession, useSessionName } from '@/lib/session';

/** Masuk dan Daftar untuk pengunjung, nama dan Buka Beranda untuk yang sudah masuk. */
export function AccountLinks() {
  const name = useSessionName();
  useEffect(() => void checkSession(), []);
  return (
    <>
      <span className="contents masuk:hidden">
        <Link href="/masuk" className={buttonClass('teks', 'max-sm:px-3')}>Masuk</Link>
        <Link href="/daftar" className={buttonClass('utama', 'max-sm:hidden')}>Daftar</Link>
      </span>
      <span className="hidden masuk:contents">
        <Link href="/profil" prefetch={false} aria-label={`Profil ${name ?? ''}`} className="flex min-h-11 items-center gap-2.5 rounded-tombol px-2 font-semibold transition-colors hover:bg-lapis max-sm:hidden">
          <Avatar name={name ?? ' '} className="size-8 text-kecil" />
          <span className="max-w-32 truncate max-md:hidden">{name?.split(' ')[0]}</span>
        </Link>
        <Link href="/beranda" prefetch={false} className={buttonClass('utama', 'max-sm:px-3')}>Buka Beranda</Link>
      </span>
    </>
  );
}
