import { Zap } from 'lucide-react';

/** Kuning hanya dipakai di sini: penanda cara cepat (Brand Identity bagian 4). */
export const QuickTip = ({ children, heading: Heading = 'h2' }: { children: React.ReactNode; heading?: 'h2' | 'h3' }) => (
  <section className="rounded-panel bg-kuning-muda p-6 max-lg:p-4">
    <div className="mb-4 flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-tombol bg-kuning text-malam"><Zap aria-hidden size={20} strokeWidth={2} /></span>
      <Heading className="text-sedang">Cara cepat</Heading>
    </div>
    {children}
  </section>
);
