'use client';

import { useEffect } from 'react';
import { useSections } from '@/lib/use-sections';
import { useSlider } from '@/lib/use-slider';

type Section = readonly [id: string, label: string];
const looks = {
  teks: { box: 'gap-1', mark: 'bg-indigo-muda', item: 'px-3.5 font-medium', on: 'text-indigo', off: 'text-abu hover:text-tinta' },
  kotak: { box: 'gap-2', mark: 'bg-indigo-kuat', item: 'border px-4 font-semibold', on: 'border-transparent text-putih', off: 'border-garis bg-kartu hover:border-indigo hover:text-indigo' },
};

/** Tautan ke bagian halaman, dengan penanda yang mengikuti bagian yang sedang dibaca. */
export function SectionNav({ ids, sections, label, look, className = '' }: { ids: readonly string[]; sections: readonly Section[]; label: string; look: keyof typeof looks; className?: string }) {
  const [active, choose] = useSections(ids);
  const ref = useSlider<HTMLElement>(active);
  const { box, mark, item, on, off } = looks[look];

  // Di HP barisnya bisa digeser, jadi pilihan aktif dibawa ke tengah.
  useEffect(() => {
    const nav = ref.current!;
    const target = nav.querySelector<HTMLElement>('[aria-current]');
    if (target) nav.scrollTo({ left: target.offsetLeft - (nav.clientWidth - target.offsetWidth) / 2, behavior: 'smooth' });
  }, [active, ref]);

  return (
    <nav ref={ref} aria-label={label} className={`relative flex ${box} ${className}`}>
      <span data-geser aria-hidden className={`absolute top-0 left-0 rounded-tombol opacity-0 ${mark}`} />
      {sections.map(([id, text]) => (
        <a key={id} href={`#${id}`} data-pilihan aria-current={active === id ? 'location' : undefined} onClick={() => choose(id)} className={`relative inline-flex min-h-11 shrink-0 items-center rounded-tombol whitespace-nowrap transition-colors ${item} ${active === id ? on : off}`}>{text}</a>
      ))}
    </nav>
  );
}
