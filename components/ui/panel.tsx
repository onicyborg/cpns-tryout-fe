import type { ComponentProps } from 'react';

export const panelClass = 'rounded-panel border border-garis bg-kartu p-6 max-lg:p-4';
/** Kartu yang seluruhnya bisa ditekan. */
export const liftClass = 'transition-[translate,box-shadow,border-color] duration-200 ease-datang hover:-translate-y-0.5 hover:border-indigo/50 hover:shadow-angkat active:translate-y-0';
export const Panel = ({ className = '', ...props }: ComponentProps<'section'>) => <section className={`${panelClass} ${className}`} {...props} />;

const tones = { hijau: 'bg-hijau-muda text-hijau', merah: 'bg-merah-muda text-merah-teks', indigo: 'bg-indigo-muda text-indigo', abu: 'bg-lapis text-abu' };
export type Tone = keyof typeof tones;
export const Tag = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => (
  <span className={`inline-block shrink-0 rounded-tombol px-2.5 py-1 text-kecil font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>
);
