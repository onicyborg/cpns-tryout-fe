'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Panel } from '@/components/ui/panel';
import { useUser } from '@/components/user-provider';

const TABS = [['/admin/pengguna', 'Pengguna'], ['/admin/undangan', 'Kode undangan'], ['/admin/soal', 'Soal']] as const;

/** Penjaga tampilan saja. Yang menolak akses adalah server. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { role } = useUser();
  const pathname = usePathname();
  if (role !== 'ADMIN') return <Panel><h1 className="text-bagian">Halaman ini khusus admin</h1><p className="mt-2">Akunmu tidak punya akses ke sini.</p></Panel>;
  return (
    <>
      <h1 className="mb-4 text-judul">Admin</h1>
      <nav aria-label="Bagian admin" className="mb-5 flex w-fit max-w-full gap-1 rounded-tombol bg-indigo-muda p-1 max-lg:w-full">
        {TABS.map(([href, label]) => {
          const active = pathname.startsWith(href);
          return <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={`flex min-h-11 items-center justify-center rounded-tombol px-3 text-center max-lg:grow ${active ? 'bg-putih font-bold text-indigo' : 'font-medium text-abu hover:text-indigo'}`}>{label}</Link>;
        })}
      </nav>
      {children}
    </>
  );
}
