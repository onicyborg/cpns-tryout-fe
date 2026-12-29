import Link from 'next/link';
import { AccountAside, AsideBubbles } from '@/components/account-aside';
import { Logo } from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="relative hidden w-1/2 max-w-[680px] flex-col justify-between overflow-hidden bg-malam p-14 text-putih lg:flex">
        <AsideBubbles />
        <Link href="/" aria-label="Jitu, halaman depan" className="relative w-fit rounded-tombol"><Logo height={40} white /></Link>
        <AccountAside />
        <span aria-hidden className="h-10" />
      </aside>
      <div className="flex grow flex-col bg-kartu px-4 py-4 lg:py-8">
        <div className="flex items-center justify-between lg:justify-end lg:px-6">
          <Link href="/" aria-label="Jitu, halaman depan" className="inline-flex min-h-11 items-center rounded-tombol lg:hidden"><Logo height={30} /></Link>
          <ThemeToggle />
        </div>
        <main className="mx-auto w-full max-w-[420px] animate-muncul py-8 lg:my-auto">{children}</main>
        <p className="mt-auto text-center text-kecil text-abu lg:hidden">Web latihan, bukan situs BKN</p>
      </div>
    </div>
  );
}
