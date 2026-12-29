'use client';

import { ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { SearchBox } from '@/components/search-box';
import { liftClass, Panel } from '@/components/ui/panel';
import { Segmented } from '@/components/ui/segmented';
import { Skeleton, SkeletonPanel } from '@/components/ui/skeleton';
import { CATEGORY_ICONS } from '@/lib/category-icons';
import { SUBTESTS } from '@/lib/format';
import type { Category, Subtest } from '@/lib/types';
import { useUrlState } from '@/lib/use-url-state';

const ORDER: Subtest[] = ['TWK', 'TIU', 'TKP'];
const TABS = [['', 'Semua'], ['TWK', 'TWK'], ['TIU', 'TIU'], ['TKP', 'TKP']] as const;
const grid = 'grid gap-3 sm:grid-cols-2 xl:grid-cols-3';

export function MaterialIndex() {
  const swr = useSWR<Category[]>('/categories');
  const [tab, setTab] = useUrlState('subtes', ORDER);
  const [q, setQ] = useUrlState('cari');
  return (
    <>
      <h1 className="text-besar max-sm:text-judul">Materi</h1>
      <p className="mt-1 mb-6 text-abu">Cara cepat, contoh, dan penjelasan untuk tiap kategori soal.</p>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Segmented full label="Subtes" value={tab} onChange={setTab} options={TABS} />
        <SearchBox label="Cari kategori" initial={q} onSearch={setQ} />
      </div>
      <Loaded swr={swr} skeleton={<div className={grid}>{Array.from({ length: 9 }, (_, i) => <SkeletonPanel key={i} className="flex items-center gap-4"><Skeleton className="size-12 shrink-0" /><Skeleton className="h-4 w-3/5" /></SkeletonPanel>)}</div>}>
        {(categories) => {
          const found = categories.filter((c) => (!tab || c.subtest === tab) && c.name.toLowerCase().includes(q.toLowerCase()));
          if (!found.length) return <Panel role="status">Tidak ada kategori yang cocok dengan “{q}”.</Panel>;
          return (
            <div className="space-y-10">
              {ORDER.map((subtest) => {
                const own = found.filter((c) => c.subtest === subtest);
                return own.length > 0 && (
                  <section key={subtest}>
                    <h2 className="mb-4 text-sedang">{SUBTESTS[subtest]} <span className="ml-1 text-isi whitespace-nowrap font-normal text-abu">{own.length} kategori</span></h2>
                    <ul className={`susun ${grid}`}>
                      {own.map((c) => {
                        const Icon = CATEGORY_ICONS[c.code] ?? BookOpen;
                        return (
                          <li key={c.code}>
                            <Link href={`/materi/${c.code}`} className={`group flex h-full min-h-20 items-center gap-4 rounded-panel border border-garis bg-kartu p-4 font-bold ${liftClass}`}>
                              <span className="grid size-12 shrink-0 place-items-center rounded-tombol bg-indigo-muda text-indigo transition-colors duration-200 group-hover:bg-indigo-kuat group-hover:text-putih"><Icon aria-hidden size={24} strokeWidth={1.75} /></span>
                              <span className="grow">{c.name}</span>
                              <ArrowRight aria-hidden size={18} strokeWidth={2} className="shrink-0 text-abu transition-[translate,color] duration-200 group-hover:translate-x-1 group-hover:text-indigo" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          );
        }}
      </Loaded>
    </>
  );
}
