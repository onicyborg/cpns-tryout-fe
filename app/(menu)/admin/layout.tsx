'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Panel } from '@/components/ui/panel';
import { useSlider } from '@/lib/use-slider';
import { useUser } from '@/components/user-provider';

const TABS = [['/admin/pengguna', 'Pengguna'], ['/admin/undangan', 'Kode undangan'], ['/admin/soal', 'Soal']] as const;

/** Penjaga tampilan saja. Yang menolak akses adalah server. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { role } = useUser();
  const pathname = usePathname();
  if (role !== 'ADMIN') return <Panel><h1 className="text-bagian">Halaman ini khusus admin</h1><p className="mt-2">Akunmu tidak punya akses ke sini.</p></Panel>;
  return <Admin pathname={pathname}>{children}</Admin>;
}

function Admin({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  const ref = useSlider<HTMLElement>(pathname);
  return (
    <>
      <h1 className="mb-5 text-besar max-sm:text-judul">Admin</h1>
      <nav ref={ref} aria-label="Bagian admin" className="group/geser relative mb-6 flex w-fit max-w-full gap-1 rounded-[14px] border border-garis bg-lapis p-1 max-lg:w-full">
        <span data-geser aria-hidden className="absolute top-0 left-0 rounded-tombol bg-indigo-kuat opacity-0" />
        {TABS.map(([href, label]) => {
          const active = pathname.startsWith(href);
          return <Link key={href} href={href} data-pilihan aria-current={active ? 'page' : undefined} className={`relative flex min-h-11 items-center justify-center rounded-tombol px-4 text-center font-semibold transition-colors max-lg:grow max-sm:px-2 ${active ? 'bg-indigo-kuat text-putih group-data-siap/geser:bg-transparent' : 'text-abu hover:text-tinta'}`}>{label}</Link>;
        })}
      </nav>
      {children}
    </>
  );
}
