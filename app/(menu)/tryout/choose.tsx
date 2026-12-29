'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { ActivePanel } from '@/components/tryout-rows';
import { buttonClass } from '@/components/ui/button';
import { liftClass, panelClass } from '@/components/ui/panel';
import { Skeleton, SkeletonPanel, SkeletonText } from '@/components/ui/skeleton';
import { SUBTESTS } from '@/lib/format';
import type { TryoutOptions } from '@/lib/types';

export function ChooseTryout() {
  const swr = useSWR<TryoutOptions>('/tryouts/options');
  return (
    <>
      <h1 className="text-besar max-sm:text-judul">Pilih tryout</h1>
      <p className="mt-1 mb-6 text-abu">Soal disusun acak khusus untukmu, dan soal yang belum pernah kamu dapat didahulukan.</p>
      <Loaded swr={swr} skeleton={<ChooseSkeleton />}>
        {({ active, minutes, subtests }) => (
          <div className="susun space-y-6">
            {active && <ActivePanel active={active} />}
            <section className="rounded-panel bg-malam p-6 text-putih lg:p-9">
              <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
                <div>
                  <h2 className="text-judul">Simulasi penuh</h2>
                  <p className="mt-2 max-w-[46ch] text-malam-abu">Paling mirip SKD. Kerjakan saat kamu punya waktu luang tanpa gangguan.</p>
                </div>
                <dl className="flex gap-8">
                  <div className="flex flex-col-reverse"><dt className="text-malam-abu">soal</dt><dd className="text-besar">{subtests.reduce((sum, s) => sum + s.questions, 0)}</dd></div>
                  <div className="flex flex-col-reverse"><dt className="text-malam-abu">menit</dt><dd className="text-besar">{minutes}</dd></div>
                </dl>
              </div>
              <ul className="my-7 flex gap-1.5">
                {subtests.map(({ id, questions }) => (
                  <li key={id} style={{ flexGrow: questions }} className="basis-0 rounded-tombol bg-malam-terang p-3 sm:p-4"><span className="block text-bagian">{id}</span><span className="text-kecil text-malam-abu">{questions} soal</span></li>
                ))}
              </ul>
              {active ? <Waiting dark /> : <Link href="/tryout/mulai/full" className={buttonClass('putih', 'min-h-12 px-6 max-lg:w-full')}>Mulai simulasi</Link>}
            </section>
            <section>
              <h2 className="mt-9 mb-4 text-sedang">Latihan satu subtes</h2>
              <ul className="grid gap-5 lg:grid-cols-3">
                {subtests.map(({ id, questions, minutes, threshold }) => (
                  <li key={id} className={`flex flex-col ${panelClass} ${active ? '' : liftClass}`}>
                    <h3 className="text-sedang">{id} saja</h3>
                    <p className="text-kecil text-abu">{SUBTESTS[id]}</p>
                    <dl className="my-5 grid grid-cols-3 gap-2">
                      {([['soal', questions], ['menit', minutes], ['ambang batas', threshold]] as const).map(([label, value]) => <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-kecil text-abu">{label}</dt><dd className="text-angka">{value}</dd></div>)}
                    </dl>
                    <div className="mt-auto">{active ? <Waiting /> : <Link href={`/tryout/mulai/${id.toLowerCase()}`} className={buttonClass('kedua', 'w-full')}>Mulai {id}</Link>}</div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </Loaded>
    </>
  );
}

const Waiting = ({ dark }: { dark?: boolean }) => <p className={`text-kecil ${dark ? 'text-malam-abu' : 'text-abu'}`}>Bisa dimulai setelah tryout yang berjalan selesai.</p>;

const ChooseSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-80 w-full rounded-panel" />
    <Skeleton className="h-7 w-52" />
    <div className="grid gap-5 lg:grid-cols-3">{[0, 1, 2].map((i) => <SkeletonPanel key={i}><SkeletonText lines={2} /><Skeleton className="my-6 h-10 w-full" /><Skeleton className="h-11 w-full" /></SkeletonPanel>)}</div>
  </div>
);
