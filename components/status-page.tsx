import type { LucideIcon } from 'lucide-react';
import { Logo } from './logo';

type Props = { icon: LucideIcon; tone?: 'indigo' | 'merah'; title: string; text: string; children: React.ReactNode };

export function StatusPage({ icon: Icon, tone = 'indigo', title, text, children }: Props) {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center px-4 py-8 text-center">
      <Logo />
      <span className={`mt-12 grid size-14 place-items-center rounded-panel ${tone === 'merah' ? 'bg-merah-muda text-merah-teks' : 'bg-indigo-muda text-indigo'}`}>
        <Icon aria-hidden size={28} strokeWidth={1.75} />
      </span>
      <h1 className="mt-4 text-judul text-balance">{title}</h1>
      <p className="mt-4 mb-4 max-w-80 text-balance text-abu">{text}</p>
      {children}
    </main>
  );
}
