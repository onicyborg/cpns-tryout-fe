'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { Panel } from '@/components/ui/panel';
import { Segmented } from '@/components/ui/segmented';
import { SUBTESTS } from '@/lib/format';
import type { Category, Subtest } from '@/lib/types';

const ORDER: Subtest[] = ['TWK', 'TIU', 'TKP'];

export function MaterialIndex() {
  const swr = useSWR<Category[]>('/categories');
  const [tab, setTab] = useState<Subtest>('TWK');
  return (
    <>
      <h1 className="text-judul">Materi</h1>
      <p className="mt-1 mb-5 text-abu">Cara cepat, contoh, dan penjelasan untuk tiap kategori soal.</p>
      <Loaded swr={swr}>
        {(categories) => (
          <>
            <div className="mb-4 lg:hidden"><Segmented full label="Subtes" value={tab} onChange={setTab} options={ORDER.map((s) => [s, s] as const)} /></div>
            <div className="grid items-start gap-5 lg:grid-cols-3">
              {ORDER.map((subtest) => (
                <Panel key={subtest} className={tab === subtest ? '' : 'max-lg:hidden'}>
                  <h2 className="mb-1 text-bagian">{SUBTESTS[subtest]}</h2>
                  <ul className="divide-y divide-garis">
                    {categories.filter((c) => c.subtest === subtest).map((c) => (
                      <li key={c.code}>
                        <Link href={`/materi/${c.code}`} className="-mx-2 flex min-h-12 items-center justify-between gap-3 rounded-tombol px-2 font-semibold hover:bg-latar hover:text-indigo">
                          {c.name}<ChevronRight aria-hidden size={18} strokeWidth={1.75} className="shrink-0 text-abu" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Panel>
              ))}
            </div>
          </>
        )}
      </Loaded>
    </>
  );
}
