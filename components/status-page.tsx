import type { LucideIcon } from 'lucide-react';
import { Logo } from './logo';

type Props = { icon: LucideIcon; tone?: 'indigo' | 'merah'; title: string; text: string; children: React.ReactNode };

export function StatusPage({ icon: Icon, tone = 'indigo', title, text, children }: Props) {
  return (
    <main className="susun grid min-h-dvh place-content-center justify-items-center px-4 py-8 text-center">
      <Logo />
      <span className={`mt-12 grid size-20 place-items-center rounded-full ${tone === 'merah' ? 'bg-merah-muda text-merah-teks' : 'bg-indigo-muda text-indigo'}`}>
        <Icon aria-hidden size={36} strokeWidth={1.75} />
      </span>
      <h1 className="mt-6 text-besar text-balance max-sm:text-judul">{title}</h1>
      <p className="mt-4 mb-6 max-w-88 text-balance text-abu">{text}</p>
      {children}
    </main>
  );
}
