'use client';

import { BookOpen, History, House, Settings, Timer, User, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSlider } from '@/lib/use-slider';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';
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

export const Avatar = ({ name, className = 'size-10' }: { name: string; className?: string }) => (
  <span aria-hidden className={`grid shrink-0 place-items-center rounded-full bg-indigo-kuat font-bold text-putih ${className}`}>{name.charAt(0).toUpperCase()}</span>
);

export function Sidebar() {
  const { name, role } = useUser();
  const isActive = useIsActive();
  const items = role === 'ADMIN' ? [...MENU, ADMIN] : MENU;
  const ref = useSlider<HTMLElement>(items.find(isActive)?.href ?? '');
  const onProfile = isActive(PROFILE);
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-y-auto bg-malam px-4 pt-7 pb-5 text-putih lg:flex">
      <Link href="/beranda" className="mx-3 mb-8 self-start rounded-tombol"><Logo white /></Link>
      <nav ref={ref} aria-label="Menu utama" className="relative flex flex-col gap-1.5">
        <span data-geser aria-hidden className="absolute top-0 left-0 rounded-tombol bg-indigo-kuat opacity-0" />
        {items.map((item) => {
          const { href, label, icon: Icon } = item;
          const active = isActive(item);
          return (
            <Link key={href} href={href} data-pilihan aria-current={active ? 'page' : undefined} className={`group relative flex min-h-12 items-center gap-3 rounded-tombol px-3.5 font-semibold transition-colors ${active ? 'text-putih' : 'text-malam-abu hover:bg-malam-terang hover:text-putih'}`}>
              <Icon aria-hidden size={20} strokeWidth={active ? 2.25 : 1.75} className="transition-transform duration-200 group-hover:scale-110" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto space-y-3 pt-6">
        <div className="flex items-center justify-between pl-3.5 text-malam-abu"><span aria-hidden className="text-kecil font-semibold">Mode gelap</span><ThemeToggle tone="malam" /></div>
        <Link href={PROFILE.href} aria-current={onProfile ? 'page' : undefined} className={`flex items-center gap-3 rounded-panel p-2.5 transition-colors ${onProfile ? 'bg-malam-terang' : 'hover:bg-malam-terang'}`}>
          <Avatar name={name} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{name}</span>
            <span className="block text-kecil text-malam-abu">Profil dan akun</span>
          </span>
        </Link>
      </div>
    </aside>
  );
}

export function BottomNav() {
  const isActive = useIsActive();
  const items = [...MENU, PROFILE];
  const ref = useSlider<HTMLElement>(items.find(isActive)?.href ?? '');
  return (
    <nav ref={ref} aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-10 flex border-t border-garis bg-kartu px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <span data-geser aria-hidden className="absolute top-0 left-0 rounded-tombol bg-indigo-muda opacity-0" />
      {items.map((item) => {
        const { href, label, icon: Icon } = item;
        const active = isActive(item);
        return (
          <Link key={href} href={href} data-pilihan aria-current={active ? 'page' : undefined} className={`relative flex min-h-13 flex-1 flex-col items-center justify-center gap-0.5 rounded-tombol text-kecil transition-colors ${active ? 'font-bold text-indigo' : 'font-medium text-abu'}`}>
            <Icon aria-hidden size={22} strokeWidth={active ? 2.25 : 1.75} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
