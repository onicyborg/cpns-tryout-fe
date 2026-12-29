import Link from 'next/link';
import { Logo } from '@/components/logo';
import { BottomNav, Sidebar } from '@/components/navigation';
import { ThemeToggle } from '@/components/theme-toggle';
import { UserProvider } from '@/components/user-provider';

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider menu>
      <div className="lg:flex">
        <a href="#isi" className="sr-only z-20 rounded-tombol bg-kartu px-4 py-2 font-semibold text-indigo focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Langsung ke isi
        </a>
        <Sidebar />
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-garis bg-kartu px-4 py-1.5 lg:hidden">
          <Link href="/beranda" className="rounded-tombol"><Logo height={30} /></Link>
          <ThemeToggle />
        </header>
        <div className="flex min-h-[calc(100dvh-57px)] min-w-0 grow flex-col px-4 pt-6 pb-24 lg:min-h-dvh lg:px-12 lg:pt-10 lg:pb-8">
          <main id="isi" tabIndex={-1} className="mx-auto w-full max-w-[1120px] grow outline-none">{children}</main>
          <footer className="mx-auto mt-12 w-full max-w-[1120px] text-center text-kecil text-balance text-abu">
            Jitu adalah web latihan, bukan situs BKN atau instansi pemerintah.
          </footer>
        </div>
        <BottomNav />
      </div>
    </UserProvider>
  );
}
