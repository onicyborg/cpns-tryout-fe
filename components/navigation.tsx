'use client';

import { BookOpen, History, House, Settings, Timer, User, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './logo';
import { useUser } from './user-provider';

type Item = { href: string; label: string; icon: LucideIcon; also?: string };
const MENU: Item[] = [
  { href: '/beranda', label: 'Beranda', icon: House },
  { href: '/materi', label: 'Materi', icon: BookOpen, also: '/latihan' },
  { href: '/tryout', label: 'Tryout', icon: Timer },
  { href: '/riwayat', label: 'Riwayat', icon: History },
];
const PROFILE: Item = { href: '/profil', label: 'Profil', icon: User };
const ADMIN: Item = { href: '/admin', label: 'Admin', icon: Settings };

function useIsActive() {
  const pathname = usePathname();
  const under = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return ({ href, also }: Item) => under(href) || (also !== undefined && under(also));
}

const row = (active: boolean) =>
  `flex min-h-11 items-center gap-3 rounded-tombol px-3 py-2 transition-colors ${
    active ? 'bg-indigo-muda font-bold text-indigo' : 'font-medium text-abu hover:bg-latar'
  }`;

export function Sidebar() {
  const { name, role } = useUser();
  const isActive = useIsActive();
  const link = (item: Item) => {
    const { href, label, icon: Icon } = item;
    const active = isActive(item);
    return (
      <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={row(active)}>
        <Icon aria-hidden size={20} strokeWidth={active ? 2 : 1.75} />
        {label}
      </Link>
    );
  };
  return (
    <aside className="sticky top-0 hidden h-dvh w-62 shrink-0 flex-col overflow-y-auto border-r border-garis bg-putih px-4 pt-7 pb-5 lg:flex">
      <Link href="/beranda" className="mx-3 mb-6 self-start"><Logo /></Link>
      <nav aria-label="Menu utama" className="flex grow flex-col gap-1">
        {MENU.map(link)}
        {role === 'ADMIN' && <div className="mt-4 border-t border-garis pt-4">{link(ADMIN)}</div>}
        <Link href={PROFILE.href} aria-current={isActive(PROFILE) ? 'page' : undefined} className={`${row(isActive(PROFILE))} mt-auto`}>
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-indigo font-semibold text-putih">
            {name.charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold">{name}</span>
            <span className="block text-kecil font-normal text-abu">Profil dan akun</span>
          </span>
        </Link>
      </nav>
    </aside>
  );
}

export function BottomNav() {
  const isActive = useIsActive();
  return (
    <nav aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-10 flex border-t border-garis bg-putih px-2 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      {[...MENU, PROFILE].map((item) => {
        const { href, label, icon: Icon } = item;
        const active = isActive(item);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex min-h-13 flex-1 flex-col items-center justify-center gap-1 rounded-tombol text-kecil ${active ? 'font-bold text-indigo' : 'font-medium text-abu'}`}
          >
            <Icon aria-hidden size={22} strokeWidth={active ? 2 : 1.75} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
