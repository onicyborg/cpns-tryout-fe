'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { ActivePanel } from '@/components/tryout-rows';
import { buttonClass } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { SUBTESTS } from '@/lib/format';
import type { TryoutOptions } from '@/lib/types';

export function ChooseTryout() {
  const swr = useSWR<TryoutOptions>('/tryouts/options');
  return (
    <>
      <h1 className="text-judul">Pilih tryout</h1>
      <p className="mt-1 mb-6 text-abu">Soal disusun acak khusus untukmu, dan soal yang belum pernah kamu dapat didahulukan.</p>
      <Loaded swr={swr}>
        {({ active, minutes, subtests }) => (
          <div className="space-y-5">
            {active && <ActivePanel active={active} />}
            <Panel>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-[24px] leading-8 font-bold">Simulasi penuh</h2>
                  <p className="mt-1 text-abu">Paling mirip SKD. Kerjakan saat kamu punya waktu luang tanpa gangguan.</p>
                </div>
                <p className="sm:text-right"><span className="block text-angka">{subtests.reduce((sum, s) => sum + s.questions, 0)} soal</span><span className="text-abu">{minutes} menit</span></p>
              </div>
              <dl className="my-4 grid grid-cols-3 gap-4 rounded-tombol bg-latar p-4">
                {subtests.map(({ id, questions }) => <div key={id}><dt className="font-semibold">{id}</dt><dd className="text-abu">{questions} soal</dd></div>)}
              </dl>
              {active ? <Waiting /> : <Link href="/tryout/mulai/full" className={buttonClass('utama', 'max-lg:w-full')}>Mulai simulasi</Link>}
            </Panel>
            <section>
              <h2 className="mb-3 text-bagian">Latihan satu subtes</h2>
              <div className="grid gap-5 lg:grid-cols-3">
                {subtests.map(({ id, questions, minutes, threshold }) => (
                  <Panel key={id}>
                    <h3 className="text-bagian">{id} saja</h3>
                    <p className="text-kecil text-abu">{SUBTESTS[id]}</p>
                    <p className="mt-3">{questions} soal, {minutes} menit</p>
                    <p className="mb-4 text-abu">Ambang batas {threshold} poin</p>
                    {active ? <Waiting /> : <Link href={`/tryout/mulai/${id.toLowerCase()}`} className={buttonClass('kedua', 'max-lg:w-full')}>Mulai {id}</Link>}
                  </Panel>
                ))}
              </div>
            </section>
          </div>
        )}
      </Loaded>
    </>
  );
}

const Waiting = () => <p className="text-kecil text-abu">Bisa dimulai setelah tryout yang berjalan selesai.</p>;
